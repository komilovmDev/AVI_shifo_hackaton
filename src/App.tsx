import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Stepper from "./components/Stepper";
import Card from "./components/Card";
import Accordion from "./components/Accordion";
import ImageUpload, { UploadedImage } from "./components/ImageUpload";
import {
  CheckboxGroup,
  RadioGroup,
  SelectInput,
  TextInput,
  Textarea
} from "./components/inputs";

type FormData = Record<string, string | string[] | UploadedImage[]>;

const STORAGE_KEY = "mediscope-form-draft";

const steps = [
  "Patient Basic Information",
  "Respiratory System Complaints",
  "Cardiovascular System",
  "Digestive System",
  "Urinary System",
  "Endocrine System",
  "Musculoskeletal System",
  "Nervous System",
  "Medical Images Upload",
  "Doctor's Recommendations"
];

const initialFormData: FormData = {
  fullName: "",
  dobDay: "",
  dobMonth: "",
  dobYear: "",
  nationality: "",
  profession: "",
  workplace: "",
  jobPosition: "",
  address: "",
  visitDateTime: "",
  mainComplaints: "",
  coughType: "",
  coughTime: [],
  coughDuration: "",
  coughIntensity: "",
  coughTriggers: "",
  sputumDailyAmount: "",
  sputumExpectoration: "",
  sputumSmell: "",
  sputumConsistency: "",
  sputumLayering: "",
  hemoptysisAmount: "",
  hemoptysisColor: "",
  hemoptysisFrequency: "",
  chestPainTypeResp: "",
  chestPainLocationResp: "",
  chestPainRelationResp: "",
  chestPainRadiationResp: "",
  chestPainFactorsResp: "",
  dyspneaRestExertionResp: "",
  dyspneaTypeResp: "",
  dyspneaAssociatedResp: "",
  dyspneaRestExertionCardio: "",
  dyspneaTypeCardio: "",
  dyspneaAssociatedCardio: "",
  chestPainTypeCardio: "",
  chestPainLocationCardio: "",
  chestPainRelationCardio: "",
  chestPainRadiationCardio: "",
  chestPainFactorsCardio: "",
  palpitationsFrequency: "",
  palpitationsTriggers: "",
  palpitationsAssociated: "",
  peripheralEdema: "",
  headacheCardio: "",
  appetiteChanges: "",
  thirstIntake: "",
  tasteChanges: "",
  badBreath: "",
  swallowingDifficulty: "",
  salivation: "",
  belching: "",
  heartburn: "",
  nausea: "",
  vomitingDetails: "",
  abdominalPainType: "",
  abdominalPainLocation: "",
  abdominalPainRelation: "",
  abdominalPainRadiation: "",
  abdominalPainFactors: "",
  bloating: "",
  bowelChanges: "",
  stoolCharacteristics: "",
  analSymptoms: "",
  flankPain: "",
  urinationDifficulty: "",
  painfulUrination: "",
  urinationFrequency: "",
  dailyUrineVolume: "",
  urineColor: "",
  incontinence: "",
  nervousnessMood: "",
  bodyProportions: "",
  weightChange: "",
  skinChanges: "",
  sexualFunction: "",
  hairGrowthChanges: "",
  excessiveThirst: "",
  boneJointPain: "",
  swelling: "",
  redness: "",
  morningStiffness: "",
  spinePain: "",
  neurologicalComplaints: "",
  mentalStatus: "",
  consciousness: "",
  eyeMovement: "",
  pupils: "",
  meningealSigns: "",
  paresisParalysis: "",
  imageType: "",
  medicalImages: [],
  recommendations: "",
  structuredNotes: ""
};

const requiredFieldsByStep: string[][] = [
  [
    "fullName",
    "dobDay",
    "dobMonth",
    "dobYear",
    "nationality",
    "profession",
    "workplace",
    "jobPosition",
    "address",
    "visitDateTime",
    "mainComplaints"
  ],
  [
    "coughType",
    "coughTime",
    "coughDuration",
    "coughIntensity",
    "coughTriggers",
    "sputumDailyAmount",
    "sputumExpectoration",
    "sputumSmell",
    "sputumConsistency",
    "sputumLayering",
    "hemoptysisAmount",
    "hemoptysisColor",
    "hemoptysisFrequency",
    "chestPainTypeResp",
    "chestPainLocationResp",
    "chestPainRelationResp",
    "chestPainRadiationResp",
    "chestPainFactorsResp",
    "dyspneaRestExertionResp",
    "dyspneaTypeResp",
    "dyspneaAssociatedResp"
  ],
  [
    "dyspneaRestExertionCardio",
    "dyspneaTypeCardio",
    "dyspneaAssociatedCardio",
    "chestPainTypeCardio",
    "chestPainLocationCardio",
    "chestPainRelationCardio",
    "chestPainRadiationCardio",
    "chestPainFactorsCardio",
    "palpitationsFrequency",
    "palpitationsTriggers",
    "palpitationsAssociated",
    "peripheralEdema",
    "headacheCardio"
  ],
  [
    "appetiteChanges",
    "thirstIntake",
    "tasteChanges",
    "badBreath",
    "swallowingDifficulty",
    "salivation",
    "belching",
    "heartburn",
    "nausea",
    "vomitingDetails",
    "abdominalPainType",
    "abdominalPainLocation",
    "abdominalPainRelation",
    "abdominalPainRadiation",
    "abdominalPainFactors",
    "bloating",
    "bowelChanges",
    "stoolCharacteristics",
    "analSymptoms"
  ],
  [
    "flankPain",
    "urinationDifficulty",
    "painfulUrination",
    "urinationFrequency",
    "dailyUrineVolume",
    "urineColor",
    "incontinence"
  ],
  [
    "nervousnessMood",
    "bodyProportions",
    "weightChange",
    "skinChanges",
    "sexualFunction",
    "hairGrowthChanges",
    "excessiveThirst"
  ],
  ["boneJointPain", "swelling", "redness", "morningStiffness", "spinePain"],
  [
    "neurologicalComplaints",
    "mentalStatus",
    "consciousness",
    "eyeMovement",
    "pupils",
    "meningealSigns",
    "paresisParalysis"
  ],
  ["imageType", "medicalImages"],
  ["recommendations", "structuredNotes"]
];

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return initialFormData;
    }
    try {
      const parsed = JSON.parse(saved) as FormData;
      return { ...initialFormData, ...parsed, medicalImages: [] };
    } catch {
      return initialFormData;
    }
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const imagesRef = React.useRef<UploadedImage[]>([]);

  const autosaveLabel = useMemo(() => {
    if (!savedAt) {
      return "Autosaving enabled";
    }
    return `Last saved at ${savedAt}`;
  }, [savedAt]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const serialized = { ...formData, medicalImages: [] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
      const now = new Date();
      setSavedAt(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    }, 600);
    return () => clearTimeout(timer);
  }, [formData]);

  const updateField = (name: string, value: string | string[] | UploadedImage[]) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = (stepIndex: number) => {
    const required = requiredFieldsByStep[stepIndex] ?? [];
    const nextErrors: Record<string, string> = {};

    required.forEach((field) => {
      const value = formData[field];
      const isEmpty =
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "") ||
        (Array.isArray(value) && value.length === 0);
      if (isEmpty) {
        nextErrors[field] = "Required field";
      }
    });

    setErrors((prev) => ({ ...prev, ...nextErrors }));
    return Object.keys(nextErrors).length === 0;
  };

  const validateAll = () => {
    let isValid = true;
    requiredFieldsByStep.forEach((_, index) => {
      if (!validateStep(index)) {
        isValid = false;
      }
    });
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = () => {
    const serialized = { ...formData, medicalImages: [] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    const now = new Date();
    setSavedAt(
      now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    );
  };

  const handleSubmit = () => {
    if (validateAll()) {
      alert("Submitted to AI Diagnostics.");
    } else {
      setCurrentStep(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addMedicalImages = (files: FileList) => {
    if (!formData.imageType || typeof formData.imageType !== "string") {
      setErrors((prev) => ({
        ...prev,
        imageType: "Select an image type before uploading."
      }));
      return;
    }

    const nextImages: UploadedImage[] = [];
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) {
        return;
      }
      const preview = URL.createObjectURL(file);
      nextImages.push({
        id: `${file.name}-${file.size}-${Date.now()}`,
        file,
        preview,
        type: formData.imageType as string
      });
    });

    if (nextImages.length) {
      const currentImages = formData.medicalImages as UploadedImage[];
      updateField("medicalImages", [...currentImages, ...nextImages]);
    }
  };

  const removeMedicalImage = (id: string) => {
    const currentImages = formData.medicalImages as UploadedImage[];
    const updated = currentImages.filter((image) => {
      if (image.id === id) {
        URL.revokeObjectURL(image.preview);
        return false;
      }
      return true;
    });
    updateField("medicalImages", updated);
  };

  useEffect(() => {
    imagesRef.current = formData.medicalImages as UploadedImage[];
  }, [formData.medicalImages]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });
    };
  }, []);

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Card
            title="Patient Basic Information"
            description="Accurate demographic data enables precise AI analysis."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="Full Name (F.I.SH)"
                name="fullName"
                required
                value={formData.fullName as string}
                onChange={(value) => updateField("fullName", value)}
                error={errors.fullName}
              />
              <div className="grid gap-4">
                <div className="text-sm font-medium text-text-primary">
                  Date of Birth <span className="text-medical-green">*</span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <SelectInput
                    label="Day"
                    name="dobDay"
                    required
                    value={formData.dobDay as string}
                    onChange={(value) => updateField("dobDay", value)}
                    options={Array.from({ length: 31 }, (_, i) => ({
                      label: `${i + 1}`,
                      value: `${i + 1}`
                    }))}
                    error={errors.dobDay}
                  />
                  <SelectInput
                    label="Month"
                    name="dobMonth"
                    required
                    value={formData.dobMonth as string}
                    onChange={(value) => updateField("dobMonth", value)}
                    options={[
                      "Jan",
                      "Feb",
                      "Mar",
                      "Apr",
                      "May",
                      "Jun",
                      "Jul",
                      "Aug",
                      "Sep",
                      "Oct",
                      "Nov",
                      "Dec"
                    ].map((month, index) => ({
                      label: month,
                      value: `${index + 1}`
                    }))}
                    error={errors.dobMonth}
                  />
                  <SelectInput
                    label="Year"
                    name="dobYear"
                    required
                    value={formData.dobYear as string}
                    onChange={(value) => updateField("dobYear", value)}
                    options={Array.from({ length: 100 }, (_, i) => {
                      const year = new Date().getFullYear() - i;
                      return { label: `${year}`, value: `${year}` };
                    })}
                    error={errors.dobYear}
                  />
                </div>
              </div>
              <TextInput
                label="Nationality"
                name="nationality"
                required
                value={formData.nationality as string}
                onChange={(value) => updateField("nationality", value)}
                error={errors.nationality}
              />
              <TextInput
                label="Profession"
                name="profession"
                required
                value={formData.profession as string}
                onChange={(value) => updateField("profession", value)}
                error={errors.profession}
              />
              <TextInput
                label="Workplace"
                name="workplace"
                required
                value={formData.workplace as string}
                onChange={(value) => updateField("workplace", value)}
                error={errors.workplace}
              />
              <TextInput
                label="Job position"
                name="jobPosition"
                required
                value={formData.jobPosition as string}
                onChange={(value) => updateField("jobPosition", value)}
                error={errors.jobPosition}
              />
              <TextInput
                label="Home address"
                name="address"
                required
                value={formData.address as string}
                onChange={(value) => updateField("address", value)}
                error={errors.address}
              />
              <TextInput
                label="Date & time of visit"
                name="visitDateTime"
                type="datetime-local"
                required
                value={formData.visitDateTime as string}
                onChange={(value) => updateField("visitDateTime", value)}
                error={errors.visitDateTime}
              />
              <div className="md:col-span-2">
                <Textarea
                  label="Main complaints at admission"
                  name="mainComplaints"
                  required
                  rows={4}
                  value={formData.mainComplaints as string}
                  onChange={(value) => updateField("mainComplaints", value)}
                  error={errors.mainComplaints}
                />
              </div>
            </div>
          </Card>
        );
      case 1:
        return (
          <Card
            title="Respiratory System Complaints"
            description="Capture cough characteristics, sputum profile, pain, and dyspnea."
          >
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <RadioGroup
                  label="Cough type"
                  name="coughType"
                  required
                  value={formData.coughType as string}
                  onChange={(value) => updateField("coughType", value)}
                  options={[
                    { label: "Dry", value: "Dry" },
                    { label: "Productive", value: "Productive" }
                  ]}
                  error={errors.coughType}
                />
                <CheckboxGroup
                  label="Time of cough"
                  name="coughTime"
                  required
                  values={(formData.coughTime as string[]) || []}
                  onChange={(values) => updateField("coughTime", values)}
                  options={[
                    { label: "Morning", value: "Morning" },
                    { label: "Evening", value: "Evening" },
                    { label: "Night", value: "Night" }
                  ]}
                  error={errors.coughTime}
                />
                <RadioGroup
                  label="Duration"
                  name="coughDuration"
                  required
                  value={formData.coughDuration as string}
                  onChange={(value) => updateField("coughDuration", value)}
                  options={[
                    { label: "Continuous", value: "Continuous" },
                    { label: "Periodic", value: "Periodic" }
                  ]}
                  error={errors.coughDuration}
                />
                <TextInput
                  label="Intensity & character"
                  name="coughIntensity"
                  required
                  value={formData.coughIntensity as string}
                  onChange={(value) => updateField("coughIntensity", value)}
                  error={errors.coughIntensity}
                />
              </div>
              <Textarea
                label="Trigger conditions"
                name="coughTriggers"
                required
                value={formData.coughTriggers as string}
                onChange={(value) => updateField("coughTriggers", value)}
                error={errors.coughTriggers}
                placeholder="Position, after eating, cold air exposure..."
              />
              <Accordion title="Sputum details" defaultOpen>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput
                    label="Daily amount"
                    name="sputumDailyAmount"
                    required
                    value={formData.sputumDailyAmount as string}
                    onChange={(value) => updateField("sputumDailyAmount", value)}
                    error={errors.sputumDailyAmount}
                  />
                  <TextInput
                    label="Ease of expectoration"
                    name="sputumExpectoration"
                    required
                    value={formData.sputumExpectoration as string}
                    onChange={(value) => updateField("sputumExpectoration", value)}
                    error={errors.sputumExpectoration}
                  />
                  <TextInput
                    label="Smell"
                    name="sputumSmell"
                    required
                    value={formData.sputumSmell as string}
                    onChange={(value) => updateField("sputumSmell", value)}
                    error={errors.sputumSmell}
                  />
                  <TextInput
                    label="Consistency"
                    name="sputumConsistency"
                    required
                    value={formData.sputumConsistency as string}
                    onChange={(value) => updateField("sputumConsistency", value)}
                    error={errors.sputumConsistency}
                  />
                  <div className="md:col-span-2">
                    <TextInput
                      label="Layering description"
                      name="sputumLayering"
                      required
                      value={formData.sputumLayering as string}
                      onChange={(value) => updateField("sputumLayering", value)}
                      error={errors.sputumLayering}
                    />
                  </div>
                </div>
              </Accordion>
              <Accordion title="Hemoptysis" defaultOpen>
                <div className="grid gap-6 md:grid-cols-3">
                  <TextInput
                    label="Amount"
                    name="hemoptysisAmount"
                    required
                    value={formData.hemoptysisAmount as string}
                    onChange={(value) => updateField("hemoptysisAmount", value)}
                    error={errors.hemoptysisAmount}
                    tooltip="Blood in sputum"
                  />
                  <TextInput
                    label="Color"
                    name="hemoptysisColor"
                    required
                    value={formData.hemoptysisColor as string}
                    onChange={(value) => updateField("hemoptysisColor", value)}
                    error={errors.hemoptysisColor}
                  />
                  <TextInput
                    label="Frequency"
                    name="hemoptysisFrequency"
                    required
                    value={formData.hemoptysisFrequency as string}
                    onChange={(value) => updateField("hemoptysisFrequency", value)}
                    error={errors.hemoptysisFrequency}
                  />
                </div>
              </Accordion>
              <Accordion title="Chest pain" defaultOpen>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput
                    label="Type"
                    name="chestPainTypeResp"
                    required
                    value={formData.chestPainTypeResp as string}
                    onChange={(value) => updateField("chestPainTypeResp", value)}
                    error={errors.chestPainTypeResp}
                  />
                  <TextInput
                    label="Location"
                    name="chestPainLocationResp"
                    required
                    value={formData.chestPainLocationResp as string}
                    onChange={(value) =>
                      updateField("chestPainLocationResp", value)
                    }
                    error={errors.chestPainLocationResp}
                  />
                  <TextInput
                    label="Relation to breathing / coughing"
                    name="chestPainRelationResp"
                    required
                    value={formData.chestPainRelationResp as string}
                    onChange={(value) =>
                      updateField("chestPainRelationResp", value)
                    }
                    error={errors.chestPainRelationResp}
                  />
                  <TextInput
                    label="Radiation"
                    name="chestPainRadiationResp"
                    required
                    value={formData.chestPainRadiationResp as string}
                    onChange={(value) =>
                      updateField("chestPainRadiationResp", value)
                    }
                    error={errors.chestPainRadiationResp}
                  />
                  <div className="md:col-span-2">
                    <TextInput
                      label="Relieving & aggravating factors"
                      name="chestPainFactorsResp"
                      required
                      value={formData.chestPainFactorsResp as string}
                      onChange={(value) =>
                        updateField("chestPainFactorsResp", value)
                      }
                      error={errors.chestPainFactorsResp}
                    />
                  </div>
                </div>
              </Accordion>
              <Accordion title="Dyspnea" defaultOpen>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput
                    label="At rest / exertion"
                    name="dyspneaRestExertionResp"
                    required
                    value={formData.dyspneaRestExertionResp as string}
                    onChange={(value) =>
                      updateField("dyspneaRestExertionResp", value)
                    }
                    error={errors.dyspneaRestExertionResp}
                    tooltip="Shortness of breath"
                  />
                  <SelectInput
                    label="Type"
                    name="dyspneaTypeResp"
                    required
                    value={formData.dyspneaTypeResp as string}
                    onChange={(value) => updateField("dyspneaTypeResp", value)}
                    options={[
                      { label: "Inspiratory", value: "Inspiratory" },
                      { label: "Expiratory", value: "Expiratory" },
                      { label: "Mixed", value: "Mixed" }
                    ]}
                    error={errors.dyspneaTypeResp}
                  />
                  <div className="md:col-span-2">
                    <Textarea
                      label="Associated symptoms"
                      name="dyspneaAssociatedResp"
                      required
                      value={formData.dyspneaAssociatedResp as string}
                      onChange={(value) =>
                        updateField("dyspneaAssociatedResp", value)
                      }
                      error={errors.dyspneaAssociatedResp}
                    />
                  </div>
                </div>
              </Accordion>
            </div>
          </Card>
        );
      case 2:
        return (
          <Card
            title="Cardiovascular System"
            description="Record cardiology-specific symptoms and associated details."
          >
            <div className="space-y-6">
              <Accordion title="Dyspnea" defaultOpen>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput
                    label="At rest / exertion"
                    name="dyspneaRestExertionCardio"
                    required
                    value={formData.dyspneaRestExertionCardio as string}
                    onChange={(value) =>
                      updateField("dyspneaRestExertionCardio", value)
                    }
                    error={errors.dyspneaRestExertionCardio}
                  />
                  <SelectInput
                    label="Type"
                    name="dyspneaTypeCardio"
                    required
                    value={formData.dyspneaTypeCardio as string}
                    onChange={(value) => updateField("dyspneaTypeCardio", value)}
                    options={[
                      { label: "Inspiratory", value: "Inspiratory" },
                      { label: "Expiratory", value: "Expiratory" },
                      { label: "Mixed", value: "Mixed" }
                    ]}
                    error={errors.dyspneaTypeCardio}
                  />
                  <div className="md:col-span-2">
                    <Textarea
                      label="Associated symptoms"
                      name="dyspneaAssociatedCardio"
                      required
                      value={formData.dyspneaAssociatedCardio as string}
                      onChange={(value) =>
                        updateField("dyspneaAssociatedCardio", value)
                      }
                      error={errors.dyspneaAssociatedCardio}
                    />
                  </div>
                </div>
              </Accordion>
              <Accordion title="Chest pain" defaultOpen>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput
                    label="Type"
                    name="chestPainTypeCardio"
                    required
                    value={formData.chestPainTypeCardio as string}
                    onChange={(value) => updateField("chestPainTypeCardio", value)}
                    error={errors.chestPainTypeCardio}
                  />
                  <TextInput
                    label="Location"
                    name="chestPainLocationCardio"
                    required
                    value={formData.chestPainLocationCardio as string}
                    onChange={(value) =>
                      updateField("chestPainLocationCardio", value)
                    }
                    error={errors.chestPainLocationCardio}
                  />
                  <TextInput
                    label="Relation to breathing / coughing"
                    name="chestPainRelationCardio"
                    required
                    value={formData.chestPainRelationCardio as string}
                    onChange={(value) =>
                      updateField("chestPainRelationCardio", value)
                    }
                    error={errors.chestPainRelationCardio}
                  />
                  <TextInput
                    label="Radiation"
                    name="chestPainRadiationCardio"
                    required
                    value={formData.chestPainRadiationCardio as string}
                    onChange={(value) =>
                      updateField("chestPainRadiationCardio", value)
                    }
                    error={errors.chestPainRadiationCardio}
                  />
                  <div className="md:col-span-2">
                    <TextInput
                      label="Relieving & aggravating factors"
                      name="chestPainFactorsCardio"
                      required
                      value={formData.chestPainFactorsCardio as string}
                      onChange={(value) =>
                        updateField("chestPainFactorsCardio", value)
                      }
                      error={errors.chestPainFactorsCardio}
                    />
                  </div>
                </div>
              </Accordion>
              <Accordion title="Palpitations" defaultOpen>
                <div className="grid gap-6 md:grid-cols-3">
                  <TextInput
                    label="Frequency"
                    name="palpitationsFrequency"
                    required
                    value={formData.palpitationsFrequency as string}
                    onChange={(value) =>
                      updateField("palpitationsFrequency", value)
                    }
                    error={errors.palpitationsFrequency}
                  />
                  <TextInput
                    label="Triggers"
                    name="palpitationsTriggers"
                    required
                    value={formData.palpitationsTriggers as string}
                    onChange={(value) =>
                      updateField("palpitationsTriggers", value)
                    }
                    error={errors.palpitationsTriggers}
                  />
                  <TextInput
                    label="Associated symptoms"
                    name="palpitationsAssociated"
                    required
                    value={formData.palpitationsAssociated as string}
                    onChange={(value) =>
                      updateField("palpitationsAssociated", value)
                    }
                    error={errors.palpitationsAssociated}
                  />
                </div>
              </Accordion>
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Peripheral edema"
                  name="peripheralEdema"
                  required
                  value={formData.peripheralEdema as string}
                  onChange={(value) => updateField("peripheralEdema", value)}
                  error={errors.peripheralEdema}
                />
                <TextInput
                  label="Headache"
                  name="headacheCardio"
                  required
                  value={formData.headacheCardio as string}
                  onChange={(value) => updateField("headacheCardio", value)}
                  error={errors.headacheCardio}
                />
              </div>
            </div>
          </Card>
        );
      case 3:
        return (
          <Card
            title="Digestive System"
            description="Document GI-related complaints and symptom patterns."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="Appetite changes"
                name="appetiteChanges"
                required
                value={formData.appetiteChanges as string}
                onChange={(value) => updateField("appetiteChanges", value)}
                error={errors.appetiteChanges}
              />
              <TextInput
                label="Thirst & fluid intake"
                name="thirstIntake"
                required
                value={formData.thirstIntake as string}
                onChange={(value) => updateField("thirstIntake", value)}
                error={errors.thirstIntake}
              />
              <TextInput
                label="Taste changes"
                name="tasteChanges"
                required
                value={formData.tasteChanges as string}
                onChange={(value) => updateField("tasteChanges", value)}
                error={errors.tasteChanges}
              />
              <TextInput
                label="Bad breath"
                name="badBreath"
                required
                value={formData.badBreath as string}
                onChange={(value) => updateField("badBreath", value)}
                error={errors.badBreath}
              />
              <TextInput
                label="Swallowing difficulty"
                name="swallowingDifficulty"
                required
                value={formData.swallowingDifficulty as string}
                onChange={(value) =>
                  updateField("swallowingDifficulty", value)
                }
                error={errors.swallowingDifficulty}
              />
              <TextInput
                label="Salivation"
                name="salivation"
                required
                value={formData.salivation as string}
                onChange={(value) => updateField("salivation", value)}
                error={errors.salivation}
              />
              <TextInput
                label="Belching"
                name="belching"
                required
                value={formData.belching as string}
                onChange={(value) => updateField("belching", value)}
                error={errors.belching}
              />
              <TextInput
                label="Heartburn"
                name="heartburn"
                required
                value={formData.heartburn as string}
                onChange={(value) => updateField("heartburn", value)}
                error={errors.heartburn}
              />
              <TextInput
                label="Nausea"
                name="nausea"
                required
                value={formData.nausea as string}
                onChange={(value) => updateField("nausea", value)}
                error={errors.nausea}
              />
              <TextInput
                label="Vomiting (detailed)"
                name="vomitingDetails"
                required
                value={formData.vomitingDetails as string}
                onChange={(value) => updateField("vomitingDetails", value)}
                error={errors.vomitingDetails}
              />
              <TextInput
                label="Abdominal pain type"
                name="abdominalPainType"
                required
                value={formData.abdominalPainType as string}
                onChange={(value) => updateField("abdominalPainType", value)}
                error={errors.abdominalPainType}
              />
              <TextInput
                label="Abdominal pain location"
                name="abdominalPainLocation"
                required
                value={formData.abdominalPainLocation as string}
                onChange={(value) =>
                  updateField("abdominalPainLocation", value)
                }
                error={errors.abdominalPainLocation}
              />
              <TextInput
                label="Abdominal pain relation"
                name="abdominalPainRelation"
                required
                value={formData.abdominalPainRelation as string}
                onChange={(value) =>
                  updateField("abdominalPainRelation", value)
                }
                error={errors.abdominalPainRelation}
              />
              <TextInput
                label="Abdominal pain radiation"
                name="abdominalPainRadiation"
                required
                value={formData.abdominalPainRadiation as string}
                onChange={(value) =>
                  updateField("abdominalPainRadiation", value)
                }
                error={errors.abdominalPainRadiation}
              />
              <TextInput
                label="Relieving & aggravating factors"
                name="abdominalPainFactors"
                required
                value={formData.abdominalPainFactors as string}
                onChange={(value) =>
                  updateField("abdominalPainFactors", value)
                }
                error={errors.abdominalPainFactors}
              />
              <TextInput
                label="Bloating"
                name="bloating"
                required
                value={formData.bloating as string}
                onChange={(value) => updateField("bloating", value)}
                error={errors.bloating}
              />
              <TextInput
                label="Bowel movement changes"
                name="bowelChanges"
                required
                value={formData.bowelChanges as string}
                onChange={(value) => updateField("bowelChanges", value)}
                error={errors.bowelChanges}
              />
              <TextInput
                label="Stool characteristics"
                name="stoolCharacteristics"
                required
                value={formData.stoolCharacteristics as string}
                onChange={(value) =>
                  updateField("stoolCharacteristics", value)
                }
                error={errors.stoolCharacteristics}
              />
              <TextInput
                label="Anal symptoms"
                name="analSymptoms"
                required
                value={formData.analSymptoms as string}
                onChange={(value) => updateField("analSymptoms", value)}
                error={errors.analSymptoms}
              />
            </div>
          </Card>
        );
      case 4:
        return (
          <Card
            title="Urinary System"
            description="Document renal and urinary tract complaints."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="Flank pain"
                name="flankPain"
                required
                value={formData.flankPain as string}
                onChange={(value) => updateField("flankPain", value)}
                error={errors.flankPain}
              />
              <TextInput
                label="Urination difficulty"
                name="urinationDifficulty"
                required
                value={formData.urinationDifficulty as string}
                onChange={(value) =>
                  updateField("urinationDifficulty", value)
                }
                error={errors.urinationDifficulty}
              />
              <TextInput
                label="Painful urination"
                name="painfulUrination"
                required
                value={formData.painfulUrination as string}
                onChange={(value) => updateField("painfulUrination", value)}
                error={errors.painfulUrination}
              />
              <TextInput
                label="Frequency (especially night)"
                name="urinationFrequency"
                required
                value={formData.urinationFrequency as string}
                onChange={(value) =>
                  updateField("urinationFrequency", value)
                }
                error={errors.urinationFrequency}
              />
              <TextInput
                label="Daily urine volume"
                name="dailyUrineVolume"
                required
                value={formData.dailyUrineVolume as string}
                onChange={(value) => updateField("dailyUrineVolume", value)}
                error={errors.dailyUrineVolume}
              />
              <TextInput
                label="Urine color"
                name="urineColor"
                required
                value={formData.urineColor as string}
                onChange={(value) => updateField("urineColor", value)}
                error={errors.urineColor}
              />
              <TextInput
                label="Incontinence"
                name="incontinence"
                required
                value={formData.incontinence as string}
                onChange={(value) => updateField("incontinence", value)}
                error={errors.incontinence}
              />
            </div>
          </Card>
        );
      case 5:
        return (
          <Card
            title="Endocrine System"
            description="Capture hormone-related symptoms and systemic changes."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="Nervousness / mood changes"
                name="nervousnessMood"
                required
                value={formData.nervousnessMood as string}
                onChange={(value) => updateField("nervousnessMood", value)}
                error={errors.nervousnessMood}
              />
              <TextInput
                label="Body proportions"
                name="bodyProportions"
                required
                value={formData.bodyProportions as string}
                onChange={(value) => updateField("bodyProportions", value)}
                error={errors.bodyProportions}
              />
              <TextInput
                label="Weight change"
                name="weightChange"
                required
                value={formData.weightChange as string}
                onChange={(value) => updateField("weightChange", value)}
                error={errors.weightChange}
              />
              <TextInput
                label="Skin changes"
                name="skinChanges"
                required
                value={formData.skinChanges as string}
                onChange={(value) => updateField("skinChanges", value)}
                error={errors.skinChanges}
              />
              <TextInput
                label="Sexual function"
                name="sexualFunction"
                required
                value={formData.sexualFunction as string}
                onChange={(value) => updateField("sexualFunction", value)}
                error={errors.sexualFunction}
              />
              <TextInput
                label="Hair growth changes"
                name="hairGrowthChanges"
                required
                value={formData.hairGrowthChanges as string}
                onChange={(value) =>
                  updateField("hairGrowthChanges", value)
                }
                error={errors.hairGrowthChanges}
              />
              <TextInput
                label="Excessive thirst"
                name="excessiveThirst"
                required
                value={formData.excessiveThirst as string}
                onChange={(value) => updateField("excessiveThirst", value)}
                error={errors.excessiveThirst}
              />
            </div>
          </Card>
        );
      case 6:
        return (
          <Card
            title="Musculoskeletal System"
            description="Record pain, swelling, and stiffness."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="Bone & joint pain"
                name="boneJointPain"
                required
                value={formData.boneJointPain as string}
                onChange={(value) => updateField("boneJointPain", value)}
                error={errors.boneJointPain}
              />
              <TextInput
                label="Swelling"
                name="swelling"
                required
                value={formData.swelling as string}
                onChange={(value) => updateField("swelling", value)}
                error={errors.swelling}
              />
              <TextInput
                label="Redness"
                name="redness"
                required
                value={formData.redness as string}
                onChange={(value) => updateField("redness", value)}
                error={errors.redness}
              />
              <TextInput
                label="Morning stiffness"
                name="morningStiffness"
                required
                value={formData.morningStiffness as string}
                onChange={(value) => updateField("morningStiffness", value)}
                error={errors.morningStiffness}
              />
              <TextInput
                label="Spine pain"
                name="spinePain"
                required
                value={formData.spinePain as string}
                onChange={(value) => updateField("spinePain", value)}
                error={errors.spinePain}
              />
            </div>
          </Card>
        );
      case 7:
        return (
          <Card
            title="Nervous System"
            description="Capture neurological status and clinical signs."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Textarea
                label="Neurological complaints"
                name="neurologicalComplaints"
                required
                value={formData.neurologicalComplaints as string}
                onChange={(value) =>
                  updateField("neurologicalComplaints", value)
                }
                error={errors.neurologicalComplaints}
              />
              <Textarea
                label="Mental status"
                name="mentalStatus"
                required
                value={formData.mentalStatus as string}
                onChange={(value) => updateField("mentalStatus", value)}
                error={errors.mentalStatus}
              />
              <TextInput
                label="Consciousness"
                name="consciousness"
                required
                value={formData.consciousness as string}
                onChange={(value) => updateField("consciousness", value)}
                error={errors.consciousness}
              />
              <TextInput
                label="Eye movement"
                name="eyeMovement"
                required
                value={formData.eyeMovement as string}
                onChange={(value) => updateField("eyeMovement", value)}
                error={errors.eyeMovement}
              />
              <TextInput
                label="Pupils"
                name="pupils"
                required
                value={formData.pupils as string}
                onChange={(value) => updateField("pupils", value)}
                error={errors.pupils}
              />
              <TextInput
                label="Meningeal signs"
                name="meningealSigns"
                required
                value={formData.meningealSigns as string}
                onChange={(value) => updateField("meningealSigns", value)}
                error={errors.meningealSigns}
                tooltip="Signs of meningeal irritation"
              />
              <TextInput
                label="Paresis / paralysis"
                name="paresisParalysis"
                required
                value={formData.paresisParalysis as string}
                onChange={(value) => updateField("paresisParalysis", value)}
                error={errors.paresisParalysis}
              />
            </div>
          </Card>
        );
      case 8:
        return (
          <Card
            title="Medical Images Upload"
            description="Attach required imaging studies for AI review."
          >
            <ImageUpload
              imageType={formData.imageType as string}
              onTypeChange={(value) => updateField("imageType", value)}
              images={(formData.medicalImages as UploadedImage[]) || []}
              onAddImages={addMedicalImages}
              onRemoveImage={removeMedicalImage}
              error={errors.imageType}
            />
            {errors.medicalImages ? (
              <p className="mt-3 text-xs text-red-500">
                {errors.medicalImages}
              </p>
            ) : null}
          </Card>
        );
      case 9:
        return (
          <Card
            title="Doctor's Recommendations"
            description="Provide clear, structured notes for AI and clinical follow-up."
          >
            <div className="space-y-6">
              <Textarea
                label="Recommendations"
                name="recommendations"
                required
                rows={6}
                value={formData.recommendations as string}
                onChange={(value) => updateField("recommendations", value)}
                error={errors.recommendations}
                placeholder="Immediate care instructions, treatment plans, and follow-up."
              />
              <Textarea
                label="Structured notes"
                name="structuredNotes"
                required
                rows={8}
                value={formData.structuredNotes as string}
                onChange={(value) => updateField("structuredNotes", value)}
                error={errors.structuredNotes}
                placeholder="Assessment: \nPlan: \nMedications: \nDiagnostics ordered:"
              />
            </div>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <Stepper
                steps={steps}
                currentStep={currentStep}
                onStepClick={(index) => setCurrentStep(index)}
              />
            </div>
          </aside>
          <section className="space-y-6">
            <div className="lg:hidden rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card">
              <div className="flex items-center justify-between text-sm font-medium text-text-primary">
                <span>
                  Step {currentStep + 1} of {steps.length}
                </span>
                <span className="text-text-muted">{steps[currentStep]}</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-soft-gray">
                <div
                  className="h-2 rounded-full bg-medical-green transition-all"
                  style={{
                    width: `${((currentStep + 1) / steps.length) * 100}%`
                  }}
                />
              </div>
            </div>
            <div className="animate-fade-in space-y-6">{renderStepContent()}</div>
          </section>
        </div>
      </main>
      <div className="sticky bottom-0 z-20 border-t border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              {autosaveLabel}
            </p>
            <p className="text-xs text-text-muted">
              All fields are required before AI diagnosis submission.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wide text-text-muted transition hover:border-medical-green hover:text-medical-green"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wide text-text-muted transition hover:border-medical-green hover:text-medical-green disabled:opacity-50"
            >
              Previous
            </button>
            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-medical-green px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-600"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-medical-green px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-600"
              >
                Submit for AI Diagnosis
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
