import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Info,
  Loader2,
  Lock,
  QrCode,
  ShieldAlert,
  Ticket,
  UserCheck,
  X,
} from 'lucide-react';
import {
  INFLUENCER_COUPON_CODES,
  LOCATION_TRIAL_DATES,
  OFFICIAL_CONTACT,
  PLAYING_POSITIONS,
  SELECTION_CATEGORIES,
  type PlayingPosition,
  type SelectionCategory,
} from '../data/kstbcaData';
import {
  submitPlayerRegistration,
  type PlayerRegistrationPayload,
} from '../services/registrationService';
import { trackEvent } from '../utils/analytics';
import { SearchableLocationSelect } from './SearchableLocationSelect';

interface RegistrationFormProps {
  selectedCategory: SelectionCategory | '';
  onCategoryChange: (category: SelectionCategory) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  dateOfBirth?: string;
  currentLocation?: string;
  trialDate?: string;
  selectionCategory?: string;
  emailAddress?: string;
  couponCode?: string;
  parentGuardianName?: string;
  parentGuardianPhone?: string;
  parentGuardianConsent?: string;
  privacyConsent?: string;
}

function extractCouponFromUrl(): string {
  if (typeof window === 'undefined') return '';

  const readParams = (queryString: string): string => {
    if (!queryString) return '';
    const params = new URLSearchParams(queryString);
    for (const [key, value] of params.entries()) {
      const k = key.toLowerCase();
      if (k === 'coupon' || k === 'ref' || k === 'code') {
        const cleaned = value.trim().replace(/\s+/g, '').slice(0, 20).toUpperCase();
        if (cleaned) return cleaned;
      }
    }
    return '';
  };

  // Check standard query string (?coupon=KST101)
  const fromSearch = readParams(window.location.search);
  if (fromSearch) return fromSearch;

  // Also check query attached after hash (/#register?coupon=KST101)
  const hashQueryIndex = window.location.hash.indexOf('?');
  if (hashQueryIndex !== -1) {
    return readParams(window.location.hash.slice(hashQueryIndex + 1));
  }

  return '';
}

export function RegistrationForm({
  selectedCategory,
  onCategoryChange,
  onOpenLegalModal,
}: RegistrationFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [trialDate, setTrialDate] = useState('');
  const [category, setCategory] = useState<SelectionCategory | ''>(selectedCategory);
  const [playingPosition, setPlayingPosition] = useState<PlayingPosition>('');
  const [emailAddress, setEmailAddress] = useState('');
  const [lockedUrlCoupon, setLockedUrlCoupon] = useState<string>(() => {
    const code = extractCouponFromUrl();
    return INFLUENCER_COUPON_CODES.includes(code) ? code : '';
  });
  const [couponCode, setCouponCode] = useState<string>(extractCouponFromUrl);
  const [parentGuardianName, setParentGuardianName] = useState('');
  const [parentGuardianPhone, setParentGuardianPhone] = useState('');
  const [parentGuardianConsent, setParentGuardianConsent] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [upiReference, setUpiReference] = useState('');
  const [upiError, setUpiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRefId, setConfirmedRefId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
      setErrors((prev) => ({ ...prev, selectionCategory: undefined }));
    }
  }, [selectedCategory]);

  useEffect(() => {
    const syncUrlCoupon = () => {
      const fromUrl = extractCouponFromUrl();
      if (fromUrl) {
        const isValidUrlCode = INFLUENCER_COUPON_CODES.includes(fromUrl);
        setLockedUrlCoupon(isValidUrlCode ? fromUrl : '');
        setCouponCode(fromUrl);
        setErrors((prev) => ({ ...prev, couponCode: undefined }));
      }
    };
    window.addEventListener('popstate', syncUrlCoupon);
    window.addEventListener('hashchange', syncUrlCoupon);
    return () => {
      window.removeEventListener('popstate', syncUrlCoupon);
      window.removeEventListener('hashchange', syncUrlCoupon);
    };
  }, []);

  useEffect(() => {
    if (!showPaymentModal) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        setShowPaymentModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPaymentModal, isSubmitting]);

  const isMinorDivision = category === 'U-17 Boys' || category === 'U-17 Girls';
  const locationDates = currentLocation
    ? (LOCATION_TRIAL_DATES[currentLocation] ?? [])
    : [];
  const hasScheduledDates = locationDates.length > 0;
  const effectiveTrialDate = hasScheduledDates
    ? trialDate
    : currentLocation
      ? 'TBD'
      : '';
  const isCouponLocked = lockedUrlCoupon !== '';
  const effectiveCouponInput = isCouponLocked ? lockedUrlCoupon : couponCode;
  const normalizedCouponCode = effectiveCouponInput
    .trim()
    .replace(/\s+/g, '')
    .slice(0, 20)
    .toUpperCase();
  const isCouponValid =
    normalizedCouponCode !== '' &&
    INFLUENCER_COUPON_CODES.includes(normalizedCouponCode);

  const handleLocationChange = (loc: string) => {
    setCurrentLocation(loc);
    setErrors((prev) => ({
      ...prev,
      currentLocation: undefined,
      trialDate: undefined,
    }));
    const datesForLocation = loc ? (LOCATION_TRIAL_DATES[loc] ?? []) : [];
    if (datesForLocation.length === 1) {
      // Single confirmed trial date (e.g. Bijapur, Bagalkot, Shimoga) — auto-select it
      setTrialDate(datesForLocation[0]);
    } else if (datesForLocation.length > 1) {
      // Multiple trial dates (e.g. Bengaluru) — let player explicitly choose
      setTrialDate((prev) =>
        datesForLocation.includes(prev) ? prev : '',
      );
    } else if (loc) {
      setTrialDate('TBD');
    } else {
      setTrialDate('');
    }
  };

  const handleQuickCategory = (cat: SelectionCategory) => {
    setCategory(cat);
    onCategoryChange(cat);
    setErrors((prev) => ({ ...prev, selectionCategory: undefined }));
    trackEvent('category_quick_select', { category: cat });
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter the player’s full name.';
    }
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!dateOfBirth) {
      next.dateOfBirth = 'Please select your date of birth.';
    }
    if (!currentLocation) {
      next.currentLocation = 'Please select your location.';
    }
    if (hasScheduledDates && !locationDates.includes(trialDate)) {
      next.trialDate = `Please select your preferred ${currentLocation} trial date.`;
    }
    if (!category) {
      next.selectionCategory = 'Please select a trial category.';
    }
    if (
      emailAddress.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())
    ) {
      next.emailAddress = 'Enter a valid email address or leave it blank.';
    }
    if (normalizedCouponCode && !isCouponValid) {
      next.couponCode =
        'Invalid coupon code. Please enter a valid code or leave it blank.';
    }
    if (isMinorDivision) {
      if (parentGuardianName.trim().length < 2) {
        next.parentGuardianName = 'Parent or guardian name is required for U-17.';
      }
      const cleanGuardianPhone = parentGuardianPhone.replace(/\D/g, '');
      if (!/^[6-9]\d{9}$/.test(cleanGuardianPhone)) {
        next.parentGuardianPhone = 'Enter a valid 10-digit guardian mobile number.';
      }
      if (!parentGuardianConsent) {
        next.parentGuardianConsent = 'Parent or guardian consent is required for U-17 trials.';
      }
    }
    if (!privacyConsent) {
      next.privacyConsent = 'Please confirm accuracy and consent to be contacted.';
    }
    return next;
  };

  const handleProceedToPayment = (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    setUpiError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!category) return;

    trackEvent('registration_pay_now_open', {
      category,
      location: currentLocation,
      trialDate: effectiveTrialDate,
    });
    setShowPaymentModal(true);
  };

  const handleConfirmPaymentAndSubmit = async () => {
    if (!category || isSubmitting) return;

    const cleanUpi = upiReference.trim();
    if (cleanUpi.length < 3) {
      setUpiError(
        'Please enter your UPI ID or UPI Transaction ID / UTR after completing payment.',
      );
      return;
    }

    setUpiError(null);
    setSubmitError(null);
    setIsSubmitting(true);
    trackEvent('registration_submit_attempt', {
      category,
      location: currentLocation,
      trialDate: effectiveTrialDate,
    });

    const payload: PlayerRegistrationPayload = {
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      mobileNumber: `+91${mobileNumber.replace(/\D/g, '')}`,
      currentLocation,
      // Also populated with effectiveTrialDate for seamless backwards compatibility
      otherLocation: effectiveTrialDate,
      trialDate: effectiveTrialDate,
      selectionCategory: category,
      dateOfBirth,
      playingPosition,
      emailAddress: emailAddress.trim(),
      parentGuardianName: isMinorDivision ? parentGuardianName.trim() : '',
      parentGuardianPhone: isMinorDivision
        ? `+91${parentGuardianPhone.replace(/\D/g, '')}`
        : '',
      parentGuardianConsent: isMinorDivision ? parentGuardianConsent : false,
      privacyConsent,
      paymentStatus: 'QR Payment Completed',
      upiReference: cleanUpi,
      couponCode: normalizedCouponCode,
      source: 'kstbca-landing-page',
    };

    const result = await submitPlayerRegistration(payload);
    setIsSubmitting(false);

    if (result.ok) {
      trackEvent('registration_submit_success', {
        category,
        location: currentLocation,
        trialDate: effectiveTrialDate,
      });
      setShowPaymentModal(false);
      setConfirmedRefId(
        result.referenceId ?? `KSTBCA-${Date.now().toString().slice(-6)}`,
      );
    } else {
      trackEvent('registration_submit_error', {
        category,
        missingEndpoint: Boolean(result.endpointMissing),
      });
      setSubmitError(
        result.message ?? 'Could not submit registration. Please try again.',
      );
    }
  };

  const handleCopyUniqueId = async () => {
    if (!confirmedRefId) return;
    try {
      await navigator.clipboard.writeText(confirmedRefId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS origins
    }
  };

  const resetForm = () => {
    setFullName('');
    setMobileNumber('');
    setDateOfBirth('');
    setCurrentLocation('');
    setTrialDate('');
    setPlayingPosition('');
    setEmailAddress('');
    setCouponCode(lockedUrlCoupon);
    setParentGuardianName('');
    setParentGuardianPhone('');
    setParentGuardianConsent(false);
    setPrivacyConsent(false);
    setUpiReference('');
    setUpiError(null);
    setShowPaymentModal(false);
    setErrors({});
    setSubmitError(null);
    setConfirmedRefId(null);
    setCopiedId(false);
  };

  return (
    <section
      id="register"
      className="bg-[#FAF4E6] px-4 py-16 text-[#171311] sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Info & Categories */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2.5 text-[11px] font-extrabold tracking-[0.18em] text-[#DD1110] uppercase">
            <span className="h-[2px] w-6 bg-[#DD1110]" />
            <span>PLAYER REGISTRATION</span>
          </div>

          <h2 className="mt-3 font-display text-4xl leading-none font-extrabold tracking-tight text-[#171311] uppercase sm:text-5xl">
            TAKE YOUR FIRST STEP
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#4F473E] sm:text-base">
            Register for the official KSTBCA selection trials for the{' '}
            <strong className="text-[#171311]">
              Dr. Abdul Hakeem Memorial T10 TBCAI Men&apos;s Senior Federation
              Cup Championship 2026 &amp; Under-17 Boys and Girls Championships
            </strong>
            .
          </p>

          {/* Dark Info Callout */}
          <div className="mt-6 rounded-2xl bg-[#171311] p-5 text-[#FFF8E8] shadow-md sm:p-6">
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>TENNIS BALL CRICKET · NOT KSCA</span>
            </div>
            <h3 className="mt-2 font-sans text-base leading-snug font-bold text-[#FFF8E8]">
              Official Karnataka State Tennis Ball Cricket selection pathway
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FFF8E8]/75">
              This registration is exclusively for Tennis Ball Cricket (T10)
              trials conducted by KSTBCA — open to players across Karnataka.
            </p>
          </div>

          {/* Official Selection Categories Quick Picker */}
          <div className="mt-7">
            <div className="text-[11px] font-extrabold tracking-[0.14em] text-[#171311] uppercase">
              OFFICIAL SELECTION CATEGORIES
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SELECTION_CATEGORIES.map((cat) => {
                const isSelected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleQuickCategory(cat)}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:text-sm ${
                      isSelected
                        ? 'border-[#DD1110] bg-[#DD1110]/8 text-[#DD1110] shadow-sm'
                        : 'border-[#171311]/12 bg-white text-[#171311] hover:border-[#DD1110]/40'
                    }`}
                  >
                    <UserCheck
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#DD1110]' : 'text-[#DD1110]/70'
                      }`}
                    />
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#5A5147]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#DD1110]" />
            <p>
              Registration enables you to attend selection trials. Progression
              to city, state, or national squads depends on on-field performance
              and official selector evaluation.
            </p>
          </div>
        </div>

        {/* Right Column: Registration Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#171311]/10 border-t-4 border-t-[#DD1110] bg-white p-6 shadow-[0_18px_50px_rgba(23,19,17,0.09)] sm:p-8">
            {confirmedRefId ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-wide text-[#171311] uppercase">
                  REGISTRATION CONFIRMED!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5A5147]">
                  Thank you, <strong className="text-[#171311]">{fullName}</strong>.
                  Your KSTBCA selection trial registration has been recorded.
                </p>

                <div className="mx-auto mt-5 inline-flex flex-col items-center rounded-xl border border-[#171311]/12 bg-[#FAF4E6] px-6 py-4">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#5A5147] uppercase">
                    YOUR UNIQUE REGISTRATION ID
                  </span>
                  <span className="mt-1 font-display text-2xl font-extrabold tracking-wider text-[#DD1110] sm:text-3xl">
                    {confirmedRefId}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUniqueId}
                    className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#171311]/15 bg-white px-3.5 py-1 text-[11px] font-bold text-[#171311] transition-colors hover:border-[#DD1110] hover:text-[#DD1110]"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">COPIED!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>COPY UNIQUE ID</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Recorded Summary Grid */}
                <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-2.5 rounded-xl border border-[#171311]/10 bg-[#FAF4E6]/50 p-3.5 text-left text-xs">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#6B6156] uppercase">
                      CATEGORY
                    </div>
                    <div className="mt-0.5 font-bold text-[#171311]">{category}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#6B6156] uppercase">
                      LOCATION
                    </div>
                    <div className="mt-0.5 font-bold text-[#171311]">
                      {currentLocation}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#6B6156] uppercase">
                      TRIAL DATE
                    </div>
                    <div className="mt-0.5 font-bold text-[#171311]">
                      {effectiveTrialDate}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#6B6156] uppercase">
                      UPI ID / UTR
                    </div>
                    <div className="mt-0.5 truncate font-bold text-[#171311]">
                      {upiReference.trim()}
                    </div>
                  </div>
                  {normalizedCouponCode && (
                    <div className="col-span-2 border-t border-[#171311]/10 pt-2">
                      <div className="text-[10px] font-bold tracking-wider text-[#6B6156] uppercase">
                        COUPON / REFERRAL CODE
                      </div>
                      <div className="mt-0.5 font-bold text-[#DD1110]">
                        {normalizedCouponCode}
                      </div>
                    </div>
                  )}
                </div>

                <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#5A5147]">
                  Please save or screenshot your <strong>Unique Registration ID</strong>{' '}
                  along with your payment receipt. Official venue and reporting
                  instructions will be sent to <strong>+91 {mobileNumber}</strong>.
                </p>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 cursor-pointer rounded-lg border border-[#171311]/20 px-5 py-2.5 text-xs font-bold tracking-wider text-[#171311] uppercase transition-colors hover:bg-[#FAF4E6]"
                >
                  REGISTER ANOTHER PLAYER
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[#171311]/8 pb-5">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-wide text-[#171311] uppercase sm:text-[26px]">
                      TRIAL REGISTRATION FORM
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B6156]">
                      Fill your details, choose your trial date, scan &amp; pay via QR, and get your Unique Registration ID.
                    </p>
                  </div>
                  <img
                    src="/images/kstbca-logo.png"
                    alt="KSTBCA Official Crest"
                    className="h-14 w-14 shrink-0 object-contain"
                  />
                </div>

                <form
                  onSubmit={handleProceedToPayment}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                    >
                      FULL NAME <span className="text-[#DD1110]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Enter player's full name"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#171311] placeholder-[#8C8275] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
                        errors.fullName
                          ? 'border-[#DD1110]'
                          : 'border-[#171311]/15 focus:border-[#DD1110]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#DD1110]">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Mobile Number + Date of Birth */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        MOBILE NUMBER <span className="text-[#DD1110]">*</span>
                      </label>
                      <div
                        className={`flex items-center overflow-hidden rounded-lg border bg-white focus-within:ring-2 focus-within:ring-[#DD1110]/20 ${
                          errors.mobileNumber
                            ? 'border-[#DD1110]'
                            : 'border-[#171311]/15 focus-within:border-[#DD1110]'
                        }`}
                      >
                        <span className="border-r border-[#171311]/10 bg-[#FAF4E6]/60 px-3 py-2.5 text-sm font-semibold text-[#5A5147]">
                          +91
                        </span>
                        <input
                          id="mobileNumber"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={mobileNumber}
                          onChange={(e) => {
                            setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10));
                            setErrors((prev) => ({
                              ...prev,
                              mobileNumber: undefined,
                            }));
                          }}
                          placeholder="10-digit mobile number"
                          className="w-full px-3 py-2.5 text-sm text-[#171311] placeholder-[#8C8275] focus:outline-none"
                        />
                      </div>
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dateOfBirth"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        DATE OF BIRTH <span className="text-[#DD1110]">*</span>
                      </label>
                      <input
                        id="dateOfBirth"
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => {
                          setDateOfBirth(e.target.value);
                          setErrors((prev) => ({ ...prev, dateOfBirth: undefined }));
                        }}
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#171311] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
                          errors.dateOfBirth
                            ? 'border-[#DD1110]'
                            : 'border-[#171311]/15 focus:border-[#DD1110]'
                        }`}
                      />
                      {errors.dateOfBirth && (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.dateOfBirth}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase">
                      LOCATION <span className="text-[#DD1110]">*</span>
                    </label>
                    <SearchableLocationSelect
                      value={currentLocation}
                      onChange={handleLocationChange}
                      hasError={Boolean(errors.currentLocation)}
                    />
                    {errors.currentLocation && (
                      <p className="mt-1 text-xs text-[#DD1110]">
                        {errors.currentLocation}
                      </p>
                    )}
                  </div>

                  {/* Selection Trial Date (Dynamic based on Location) */}
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase">
                      SELECTION TRIAL DATE{' '}
                      <span className="text-[#DD1110]">*</span>
                    </label>

                    {!currentLocation ? (
                      <div className="flex items-center gap-2.5 rounded-lg border border-dashed border-[#171311]/20 bg-[#FAF4E6]/50 px-3.5 py-2.5 text-xs text-[#6B6156]">
                        <Calendar className="h-4 w-4 shrink-0 text-[#8C8275]" />
                        <span>
                          Select a location above to view available selection trial
                          dates.
                        </span>
                      </div>
                    ) : hasScheduledDates ? (
                      <div>
                        <div
                          className={`grid gap-2.5 ${
                            locationDates.length > 1
                              ? 'sm:grid-cols-2'
                              : 'grid-cols-1'
                          }`}
                        >
                          {locationDates.map((dateOption) => {
                            const selected = trialDate === dateOption;
                            return (
                              <button
                                key={dateOption}
                                type="button"
                                onClick={() => {
                                  setTrialDate(dateOption);
                                  setErrors((prev) => ({
                                    ...prev,
                                    trialDate: undefined,
                                  }));
                                }}
                                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all ${
                                  selected
                                    ? 'border-[#DD1110] bg-[#DD1110]/8 text-[#171311] ring-1 ring-[#DD1110]/30'
                                    : errors.trialDate
                                      ? 'border-[#DD1110]/60 bg-white text-[#171311] hover:border-[#DD1110]'
                                      : 'border-[#171311]/15 bg-white text-[#171311] hover:border-[#DD1110]/50 hover:bg-[#FAF4E6]/50'
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <Calendar
                                    className={`h-4 w-4 shrink-0 ${
                                      selected ? 'text-[#DD1110]' : 'text-[#5A5147]'
                                    }`}
                                  />
                                  <span className="text-xs font-bold sm:text-sm">
                                    {dateOption}
                                  </span>
                                </span>
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                    selected
                                      ? 'border-[#DD1110] bg-[#DD1110] text-white'
                                      : 'border-[#171311]/25'
                                  }`}
                                >
                                  {selected && <Check className="h-2.5 w-2.5" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.trialDate && (
                          <p className="mt-1 text-xs text-[#DD1110]">
                            {errors.trialDate}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-[#EAB308]/45 bg-[#FAF4E6] px-3.5 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <Clock className="h-4 w-4 shrink-0 text-[#B58105]" />
                          <div>
                            <div className="text-xs font-bold text-[#171311] sm:text-sm">
                              TBD (To Be Decided)
                            </div>
                            <div className="text-[11px] text-[#5A5147]">
                              Official trial date for {currentLocation} will be
                              announced soon &amp; shared on your mobile.
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#171311] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-[#EAB308] uppercase">
                          TBD
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Selection Category + Playing Position */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="selectionCategory"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        SELECTION CATEGORY{' '}
                        <span className="text-[#DD1110]">*</span>
                      </label>
                      <select
                        id="selectionCategory"
                        value={category}
                        onChange={(e) => {
                          const val = e.target.value as SelectionCategory | '';
                          setCategory(val);
                          if (val) onCategoryChange(val);
                          setErrors((prev) => ({
                            ...prev,
                            selectionCategory: undefined,
                          }));
                        }}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#171311] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
                          errors.selectionCategory
                            ? 'border-[#DD1110]'
                            : 'border-[#171311]/15 focus:border-[#DD1110]'
                        }`}
                      >
                        <option value="">Select category</option>
                        {SELECTION_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      {errors.selectionCategory && (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.selectionCategory}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="playingPosition"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        PLAYING POSITION{' '}
                        <span className="font-normal text-[#8C8275] normal-case">
                          (Optional)
                        </span>
                      </label>
                      <select
                        id="playingPosition"
                        value={playingPosition}
                        onChange={(e) =>
                          setPlayingPosition(e.target.value as PlayingPosition)
                        }
                        className="w-full rounded-lg border border-[#171311]/15 bg-white px-3.5 py-2.5 text-sm text-[#171311] focus:border-[#DD1110] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none"
                      >
                        <option value="">Select playing role</option>
                        {PLAYING_POSITIONS.map((pos) => (
                          <option key={pos} value={pos}>
                            {pos}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Conditional Parent / Guardian Fields for U-17 */}
                  {isMinorDivision && (
                    <div className="space-y-3 rounded-xl border border-[#EAB308]/40 bg-[#FAF4E6] p-4">
                      <div className="text-[11px] font-extrabold tracking-[0.12em] text-[#171311] uppercase">
                        PARENT / GUARDIAN CONSENT (REQUIRED FOR {category})
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="guardianName"
                            className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-[#4F473E] uppercase"
                          >
                            GUARDIAN FULL NAME{' '}
                            <span className="text-[#DD1110]">*</span>
                          </label>
                          <input
                            id="guardianName"
                            type="text"
                            value={parentGuardianName}
                            onChange={(e) => {
                              setParentGuardianName(e.target.value);
                              setErrors((prev) => ({
                                ...prev,
                                parentGuardianName: undefined,
                              }));
                            }}
                            placeholder="Parent / Guardian name"
                            className="w-full rounded-lg border border-[#171311]/15 bg-white px-3 py-2 text-sm text-[#171311] focus:border-[#DD1110] focus:outline-none"
                          />
                          {errors.parentGuardianName && (
                            <p className="mt-1 text-xs text-[#DD1110]">
                              {errors.parentGuardianName}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="guardianPhone"
                            className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-[#4F473E] uppercase"
                          >
                            GUARDIAN MOBILE{' '}
                            <span className="text-[#DD1110]">*</span>
                          </label>
                          <input
                            id="guardianPhone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={parentGuardianPhone}
                            onChange={(e) => {
                              setParentGuardianPhone(
                                e.target.value.replace(/\D/g, '').slice(0, 10),
                              );
                              setErrors((prev) => ({
                                ...prev,
                                parentGuardianPhone: undefined,
                              }));
                            }}
                            placeholder="10-digit guardian mobile"
                            className="w-full rounded-lg border border-[#171311]/15 bg-white px-3 py-2 text-sm text-[#171311] focus:border-[#DD1110] focus:outline-none"
                          />
                          {errors.parentGuardianPhone && (
                            <p className="mt-1 text-xs text-[#DD1110]">
                              {errors.parentGuardianPhone}
                            </p>
                          )}
                        </div>
                      </div>
                      <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#4F473E]">
                        <input
                          type="checkbox"
                          checked={parentGuardianConsent}
                          onChange={(e) => {
                            setParentGuardianConsent(e.target.checked);
                            setErrors((prev) => ({
                              ...prev,
                              parentGuardianConsent: undefined,
                            }));
                          }}
                          className="mt-0.5 h-4 w-4 rounded border-[#171311]/30 accent-[#DD1110]"
                        />
                        <span>
                          As parent/legal guardian, I permit the player to
                          participate in the KSTBCA U-17 selection trials.
                        </span>
                      </label>
                      {errors.parentGuardianConsent && (
                        <p className="text-xs text-[#DD1110]">
                          {errors.parentGuardianConsent}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Email Address + Coupon / Referral Code */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="emailAddress"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        EMAIL ADDRESS{' '}
                        <span className="font-normal text-[#8C8275] normal-case">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="emailAddress"
                        type="email"
                        value={emailAddress}
                        onChange={(e) => {
                          setEmailAddress(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            emailAddress: undefined,
                          }));
                        }}
                        placeholder="name@example.com"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#171311] placeholder-[#8C8275] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
                          errors.emailAddress
                            ? 'border-[#DD1110]'
                            : 'border-[#171311]/15 focus:border-[#DD1110]'
                        }`}
                      />
                      {errors.emailAddress && (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.emailAddress}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="couponCode"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        COUPON / REFERRAL CODE{' '}
                        <span className="font-normal text-[#8C8275] normal-case">
                          {isCouponLocked ? '(Applied via link)' : '(Optional)'}
                        </span>
                      </label>
                      <div className="relative">
                        <Ticket
                          className={`pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 ${
                            isCouponValid ? 'text-emerald-600' : 'text-[#8C8275]'
                          }`}
                        />
                        <input
                          id="couponCode"
                          type="text"
                          maxLength={20}
                          value={effectiveCouponInput}
                          readOnly={isCouponLocked}
                          disabled={isCouponLocked}
                          aria-readonly={isCouponLocked}
                          onChange={(e) => {
                            if (isCouponLocked) return;
                            setCouponCode(e.target.value.toUpperCase());
                            setErrors((prev) => ({
                              ...prev,
                              couponCode: undefined,
                            }));
                          }}
                          placeholder="Enter code (if any)"
                          className={`w-full rounded-lg border py-2.5 pr-9 pl-9 text-sm font-medium tracking-wide uppercase placeholder-[#8C8275] placeholder:font-normal placeholder:tracking-normal placeholder:normal-case focus:ring-2 focus:outline-none ${
                            isCouponLocked
                              ? 'cursor-not-allowed border-emerald-600/60 bg-[#FAF4E6]/80 font-bold text-[#171311] select-none'
                              : errors.couponCode
                                ? 'border-[#DD1110] bg-white text-[#171311] focus:border-[#DD1110] focus:ring-[#DD1110]/20'
                                : isCouponValid
                                  ? 'border-emerald-600 bg-white text-[#171311] focus:border-emerald-600 focus:ring-emerald-600/20'
                                  : 'border-[#171311]/15 bg-white text-[#171311] focus:border-[#DD1110] focus:ring-[#DD1110]/20'
                          }`}
                        />
                        {isCouponLocked ? (
                          <Lock className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-emerald-700" />
                        ) : (
                          isCouponValid && (
                            <Check className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-emerald-600" />
                          )
                        )}
                      </div>
                      {errors.couponCode ? (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.couponCode}
                        </p>
                      ) : isCouponLocked ? (
                        <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                          Locked via referral link ({lockedUrlCoupon}).
                        </p>
                      ) : isCouponValid ? (
                        <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                          Valid referral code applied ({normalizedCouponCode}).
                        </p>
                      ) : (
                        <p className="mt-1 text-[11px] text-[#6B6156]">
                          Optional — enter a referral code if shared with you.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Privacy & Terms Checkbox */}
                  <div className="pt-1">
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#5A5147]">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => {
                          setPrivacyConsent(e.target.checked);
                          setErrors((prev) => ({
                            ...prev,
                            privacyConsent: undefined,
                          }));
                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#171311]/30 accent-[#DD1110]"
                      />
                      <span>
                        I confirm that the details submitted are accurate and
                        consent to KSTBCA contacting me regarding selection
                        trials and official updates in line with the{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegalModal('privacy')}
                          className="cursor-pointer font-semibold text-[#DD1110] underline underline-offset-2 hover:text-[#B80D0C]"
                        >
                          Privacy Policy
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegalModal('terms')}
                          className="cursor-pointer font-semibold text-[#DD1110] underline underline-offset-2 hover:text-[#B80D0C]"
                        >
                          Terms &amp; Conditions
                        </button>
                        .
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="mt-1 text-xs text-[#DD1110]">
                        {errors.privacyConsent}
                      </p>
                    )}
                  </div>

                  {/* Pay Now Button */}
                  <button
                    type="submit"
                    className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#DD1110] px-6 py-3.5 font-display text-base font-extrabold tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_rgba(221,17,16,0.28)] transition-all hover:bg-[#B80D0C]"
                  >
                    <QrCode className="h-4 w-4" />
                    <span>PAY NOW</span>
                  </button>

                  <p className="text-center text-[11px] text-[#6B6156]">
                    Clicking <strong>Pay Now</strong> opens the official KSTBCA
                    payment QR code. After payment, enter your UPI ID / UTR and
                    submit to receive your Unique Registration ID.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Payment QR Modal */}
      {showPaymentModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-qr-heading"
          onClick={() => {
            if (!isSubmitting) setShowPaymentModal(false);
          }}
        >
          <div
            className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#171311]/15 bg-white p-5 text-[#171311] shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#171311]/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.16em] text-[#DD1110] uppercase">
                  <QrCode className="h-3.5 w-3.5" />
                  <span>STEP 2 OF 2 · COMPLETE PAYMENT</span>
                </div>
                <h3
                  id="payment-qr-heading"
                  className="mt-1 font-display text-2xl font-extrabold tracking-wide text-[#171311] uppercase"
                >
                  SCAN QR TO PAY
                </h3>
                <p className="mt-0.5 text-xs text-[#5A5147]">
                  <strong className="text-[#171311]">{fullName.trim()}</strong> ·{' '}
                  {category} · {currentLocation} ({effectiveTrialDate})
                  {normalizedCouponCode && (
                    <>
                      {' '}
                      · Coupon:{' '}
                      <strong className="text-[#DD1110]">
                        {normalizedCouponCode}
                      </strong>
                    </>
                  )}
                </p>
              </div>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowPaymentModal(false)}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#FAF4E6] text-[#171311] transition-colors hover:bg-[#171311]/10 disabled:opacity-50"
                aria-label="Close payment modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Official QR Code Poster */}
            <div className="mt-4 overflow-hidden rounded-xl border border-[#171311]/12 bg-[#FAF4E6] p-2.5 text-center">
              <img
                src="/images/payment-qr.jpg?v=2"
                alt="KSTBCA Scan Here For Payment QR Code"
                className="mx-auto max-h-[340px] w-auto rounded-lg object-contain shadow-sm"
              />
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] font-medium text-[#5A5147]">
                  Scan with GPay, PhonePe, Paytm or any UPI app
                </span>
                <a
                  href="/images/payment-qr.jpg"
                  download="KSTBCA-Payment-QR.jpg"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#171311] px-3 py-1 text-[10px] font-bold tracking-wider text-[#FFF8E8] uppercase transition-colors hover:bg-[#DD1110]"
                >
                  <Download className="h-3 w-3" />
                  <span>Save QR</span>
                </a>
              </div>
            </div>

            {/* Required UPI ID / Transaction UTR Input */}
            <div className="mt-4">
              <label
                htmlFor="upiReference"
                className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
              >
                UPI ID / TRANSACTION ID (UTR){' '}
                <span className="text-[#DD1110]">*</span>
              </label>
              <input
                id="upiReference"
                type="text"
                value={upiReference}
                onChange={(e) => {
                  setUpiReference(e.target.value);
                  setUpiError(null);
                }}
                placeholder="Enter your UPI ID (e.g. name@upi) or 12-digit UTR"
                disabled={isSubmitting}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#171311] placeholder-[#8C8275] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none disabled:opacity-60 ${
                  upiError
                    ? 'border-[#DD1110]'
                    : 'border-[#171311]/15 focus:border-[#DD1110]'
                }`}
              />
              {upiError ? (
                <p className="mt-1 text-xs text-[#DD1110]">{upiError}</p>
              ) : (
                <p className="mt-1 text-[11px] text-[#6B6156]">
                  Recorded in KSTBCA&apos;s sheet to verify your payment alongside
                  your Unique Registration ID.
                </p>
              )}
            </div>

            {/* Submission Error Banner */}
            {submitError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DD1110]/25 bg-[#DD1110]/5 p-3 text-xs leading-relaxed text-[#8E0B0B]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DD1110]" />
                <div>
                  <p className="font-semibold">{submitError}</p>
                  <p className="mt-1 text-[#5A5147]">
                    Helpdesk:{' '}
                    <a
                      href={OFFICIAL_CONTACT.phoneHref}
                      className="font-semibold text-[#171311] underline"
                    >
                      {OFFICIAL_CONTACT.phone}
                    </a>
                  </p>
                </div>
              </div>
            )}

            {/* Confirm Payment & Submit */}
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmPaymentAndSubmit}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DD1110] px-5 py-3.5 font-display text-base font-extrabold tracking-[0.1em] text-white uppercase shadow-[0_10px_24px_rgba(221,17,16,0.28)] transition-all hover:bg-[#B80D0C] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>GENERATING UNIQUE ID...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>PAYMENT DONE · SUBMIT &amp; GET UNIQUE ID</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowPaymentModal(false)}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#171311]/15 px-4 py-2.5 text-xs font-bold tracking-wider text-[#5A5147] uppercase transition-colors hover:bg-[#FAF4E6] hover:text-[#171311] disabled:opacity-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Edit Details</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
