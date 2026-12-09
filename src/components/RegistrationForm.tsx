import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import {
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
  otherLocation?: string;
  selectionCategory?: string;
  emailAddress?: string;
  parentGuardianName?: string;
  parentGuardianPhone?: string;
  parentGuardianConsent?: string;
  privacyConsent?: string;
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
  const [otherLocation, setOtherLocation] = useState('');
  const [category, setCategory] = useState<SelectionCategory | ''>(selectedCategory);
  const [playingPosition, setPlayingPosition] = useState<PlayingPosition>('');
  const [emailAddress, setEmailAddress] = useState('');
  const [parentGuardianName, setParentGuardianName] = useState('');
  const [parentGuardianPhone, setParentGuardianPhone] = useState('');
  const [parentGuardianConsent, setParentGuardianConsent] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRefId, setConfirmedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
      setErrors((prev) => ({ ...prev, selectionCategory: undefined }));
    }
  }, [selectedCategory]);

  const isMinorDivision = category === 'U-17 Boys' || category === 'U-17 Girls';
  const isOtherLocation = currentLocation === 'Other (Specify)';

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
      next.currentLocation = 'Please select your district or city.';
    }
    if (isOtherLocation && otherLocation.trim().length < 2) {
      next.otherLocation = 'Please specify your town or district.';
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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!category) return;

    setIsSubmitting(true);
    trackEvent('registration_submit_attempt', { category });

    const payload: PlayerRegistrationPayload = {
      submittedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      mobileNumber: `+91${mobileNumber.replace(/\D/g, '')}`,
      currentLocation,
      otherLocation: isOtherLocation ? otherLocation.trim() : '',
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
      source: 'kstbca-landing-page',
    };

    const result = await submitPlayerRegistration(payload);
    setIsSubmitting(false);

    if (result.ok) {
      trackEvent('registration_submit_success', { category });
      setConfirmedRefId(result.referenceId ?? 'KSTBCA-CONFIRMED');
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

  const resetForm = () => {
    setFullName('');
    setMobileNumber('');
    setDateOfBirth('');
    setCurrentLocation('');
    setOtherLocation('');
    setPlayingPosition('');
    setEmailAddress('');
    setParentGuardianName('');
    setParentGuardianPhone('');
    setParentGuardianConsent(false);
    setPrivacyConsent(false);
    setErrors({});
    setSubmitError(null);
    setConfirmedRefId(null);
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
            Register for the official KSTBCA Tennis Ball Cricket (T10) selection
            trials. Your opportunity to represent Bengaluru and Karnataka starts
            here.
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
              trials conducted by KSTBCA — open to players across all Karnataka
              districts.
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
                  REGISTRATION RECEIVED!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5A5147]">
                  Thank you, <strong className="text-[#171311]">{fullName}</strong>.
                  Your KSTBCA selection trial registration for{' '}
                  <strong className="text-[#171311]">{category}</strong> has been
                  recorded.
                </p>
                <div className="mx-auto mt-5 inline-flex flex-col rounded-xl border border-[#171311]/10 bg-[#FAF4E6] px-6 py-3">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#5A5147] uppercase">
                    REFERENCE ID
                  </span>
                  <span className="mt-0.5 font-display text-2xl font-extrabold tracking-wider text-[#DD1110]">
                    {confirmedRefId}
                  </span>
                </div>
                <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#5A5147]">
                  Official trial dates, ground venue, and reporting instructions
                  will be sent to <strong>+91 {mobileNumber}</strong>.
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
                      Takes less than 60 seconds to apply.
                    </p>
                  </div>
                  <img
                    src="/images/kstbca-logo.png"
                    alt="KSTBCA Crest"
                    className="h-10 w-10 shrink-0 rounded-full border border-[#EAB308]/40 object-cover"
                  />
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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

                  {/* Current Location */}
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase">
                      CURRENT LOCATION (DISTRICT / CITY){' '}
                      <span className="text-[#DD1110]">*</span>
                    </label>
                    <SearchableLocationSelect
                      value={currentLocation}
                      onChange={(loc) => {
                        setCurrentLocation(loc);
                        setErrors((prev) => ({
                          ...prev,
                          currentLocation: undefined,
                        }));
                      }}
                      hasError={Boolean(errors.currentLocation)}
                    />
                    {errors.currentLocation && (
                      <p className="mt-1 text-xs text-[#DD1110]">
                        {errors.currentLocation}
                      </p>
                    )}
                  </div>

                  {isOtherLocation && (
                    <div>
                      <label
                        htmlFor="otherLocation"
                        className="mb-1.5 block text-[11px] font-bold tracking-[0.1em] text-[#171311] uppercase"
                      >
                        SPECIFY YOUR LOCATION{' '}
                        <span className="text-[#DD1110]">*</span>
                      </label>
                      <input
                        id="otherLocation"
                        type="text"
                        value={otherLocation}
                        onChange={(e) => {
                          setOtherLocation(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            otherLocation: undefined,
                          }));
                        }}
                        placeholder="Enter your city / taluk / district"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#171311] placeholder-[#8C8275] focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
                          errors.otherLocation
                            ? 'border-[#DD1110]'
                            : 'border-[#171311]/15 focus:border-[#DD1110]'
                        }`}
                      />
                      {errors.otherLocation && (
                        <p className="mt-1 text-xs text-[#DD1110]">
                          {errors.otherLocation}
                        </p>
                      )}
                    </div>
                  )}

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

                  {/* Email Address */}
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
                        setErrors((prev) => ({ ...prev, emailAddress: undefined }));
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

                  {/* Submission Error Banner */}
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-[#DD1110]/25 bg-[#DD1110]/5 p-3.5 text-xs leading-relaxed text-[#8E0B0B]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DD1110]" />
                      <div>
                        <p className="font-semibold">{submitError}</p>
                        <p className="mt-1 text-[#5A5147]">
                          Official KSTBCA Helpdesk:{' '}
                          <a
                            href={OFFICIAL_CONTACT.phoneHref}
                            className="font-semibold text-[#171311] underline"
                          >
                            {OFFICIAL_CONTACT.phone}
                          </a>{' '}
                          ·{' '}
                          <a
                            href={OFFICIAL_CONTACT.emailHref}
                            className="font-semibold text-[#171311] underline"
                          >
                            {OFFICIAL_CONTACT.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DD1110] px-6 py-3.5 font-display text-base font-extrabold tracking-[0.12em] text-white uppercase shadow-[0_10px_24px_rgba(221,17,16,0.28)] transition-all hover:bg-[#B80D0C] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>SUBMITTING...</span>
                      </>
                    ) : (
                      <span>SUBMIT REGISTRATION</span>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
