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
  "Bemorning pasport ma'lumotlari",
  "Umumiy ko‘rik",
  "Klinikaga murojaat / Shikoyatlar va belgilar",
  "Hayot anamnezi",
  "Ob'ektiv tekshiruv",
  "Laboratoriya natijalari",
  "Tibbiy tasvirlarni yuklash"
];

type LabRow = {
  key: string;
  label: string;
  unit?: string;
  ref?: string;
};

const oakRows: LabRow[] = [
  { key: "oakWbc", label: "Leukotsitlar (WBC)", unit: "×10⁹/л", ref: "3.89 – 9.23" },
  { key: "oakRbc", label: "Eritrotsitlar (RBC)", unit: "×10¹²/л", ref: "3.66 – 4.76" },
  { key: "oakHgb", label: "Gemoglobin (HGB)", unit: "г/л", ref: "115.5 – 142.0" },
  { key: "oakHct", label: "Gematokrit (HCT)", unit: "%", ref: "34.26 – 43.45" },
  { key: "oakMcv", label: "O'rtacha eritrotsit hajmi (MCV)", unit: "фл", ref: "86.5 – 101.79" },
  { key: "oakMch", label: "Eritrotsitdagi o'rtacha Hb (MCH)", unit: "пг", ref: "27.23 – 33.76" },
  { key: "oakMchc", label: "O'rtacha Hb konsentratsiyasi (MCHC)", unit: "г/л", ref: "30.59 – 33.76" },
  { key: "oakRdwCv", label: "RDW-CV", unit: "%", ref: "11.63 – 14.87" },
  { key: "oakRdwSd", label: "RDW-SD", unit: "фл", ref: "38.3 – 51.62" },
  { key: "oakPlt", label: "Trombotsitlar (PLT)", unit: "×10⁹/л", ref: "131.0 – 362.0" },
  { key: "oakPct", label: "Trombokrit (PCT)", unit: "%", ref: "0.17 – 0.39" },
  { key: "oakMpv", label: "O'rtacha trombotsit hajmi (MPV)", unit: "фл", ref: "9.0 – 13.0" },
  { key: "oakPdw", label: "PDW", unit: "%", ref: "9.3 – 16.7" }
];

const oamRows: LabRow[] = [
  { key: "oamColor", label: "Rang", unit: "—", ref: "sariq" },
  { key: "oamClarity", label: "Shaffoflik", unit: "—", ref: "tiniq" },
  { key: "oamSediment", label: "Cho'kindi", unit: "—", ref: "ahamiyatsiz miqdor" },
  { key: "oamReaction", label: "Reaksiya (pH)", unit: "—", ref: "kuchsiz kislotali" },
  { key: "oamBilirubin", label: "Bilirubin", unit: "mkmol/l", ref: "0 – 3.4" },
  { key: "oamUrobilinogen", label: "Urobilinogen", unit: "mkmol/l", ref: "0 – 17" },
  { key: "oamKetones", label: "Ketonlar", unit: "mmol/l", ref: "0 – 0.5" },
  { key: "oamAscorbic", label: "Askorbin kislota", unit: "mg/l", ref: "yo'q" },
  { key: "oamGlucose", label: "Glyukoza", unit: "mmol/l", ref: "0 – 1.7" },
  { key: "oamProtein", label: "Oqsil", unit: "g/l", ref: "0 – 0.1" },
  { key: "oamBlood", label: "Qon", unit: "er/mkl", ref: "0 – 5" },
  { key: "oamPh", label: "pH", unit: "—", ref: "4.8 – 7.4" },
  { key: "oamNitrites", label: "Nitritlar", unit: "—", ref: "manfiy" },
  { key: "oamLeukocytesNum", label: "Leukotsitlar (raqamli)", unit: "leyk/mkl", ref: "0 – 10" },
  { key: "oamSpecificGravity", label: "O'ziga xos og'irlik", unit: "—", ref: "1016 – 1022" },
  { key: "oamSquamousEpithelium", label: "Yassi epiteliy", unit: "k.m.da", ref: "< 5" },
  { key: "oamLeukocytesMicro", label: "Leukotsitlar (mikroskopiya)", unit: "k.m.da", ref: "0 – 5" },
  { key: "oamRbcUnchanged", label: "O'zgarmagan eritrotsitlar", unit: "k.m.da", ref: "aniqlanmadi" },
  { key: "oamRbcChanged", label: "O'zgargan eritrotsitlar", unit: "k.m.da", ref: "0 – 2" },
  { key: "oamBacteria", label: "Bakteriyalar", unit: "k.m.da", ref: "aniqlanmadi" },
  { key: "oamMucus", label: "Shilimshiq", unit: "k.m.da", ref: "ahamiyatsiz miqdor" }
];

const bioRows: LabRow[] = [
  { key: "bioBilt", label: "Umumiy bilirubin (BILT)", unit: "mkmol/l", ref: "2.00 – 13.50" },
  { key: "bioBild", label: "To'g'ridan-to'g'ri bilirubin (BILD)", unit: "mkmol/l", ref: "0.00 – 5.50" },
  { key: "bioAst", label: "AST", unit: "b./l", ref: "8.0 – 42.0" },
  { key: "bioAlt", label: "ALT", unit: "b./l", ref: "10.0 – 58.0" },
  { key: "bioUrea", label: "Mochevina", unit: "mmol/l", ref: "3.50 – 9.20" },
  { key: "bioCreatinine", label: "Kreatinin", unit: "mkmol/l", ref: "26.0 – 130.0" },
  { key: "bioTotalProtein", label: "Umumiy oqsil", unit: "g/l", ref: "55.0 – 75.0" },
  { key: "bioAlbumin", label: "Albumin", unit: "g/l", ref: "25.0 – 39.0" },
  { key: "bioAlp", label: "Sho'rtuvchi fosfataza", unit: "b./l", ref: "10 – 70" },
  { key: "bioAmylase", label: "α-Amilaza", unit: "b./l", ref: "300 – 1500" },
  { key: "bioGlucose", label: "Glyukoza", unit: "mmol/l", ref: "4.30 – 7.30" },
  { key: "bioLdh", label: "LDG", unit: "b./l", ref: "23 – 220" },
  { key: "bioGlobulin", label: "Globulin", unit: "g/l", ref: "30.00 – 36.00" },
  { key: "bioAlbGlob", label: "ALB/GLOB", unit: "—", ref: "0.600 – 1.300" },
  { key: "bioRitis", label: "Ritis koeffitsiyenti", unit: "—", ref: "—" }
];

const immunRows: LabRow[] = [
  { key: "immCd3", label: "CD3+", ref: "58–85" },
  { key: "immCd3Hla", label: "CD3+HLA-DR+", ref: "3–15" },
  { key: "immCd4Cd8Minus", label: "CD4+CD8–", ref: "30–56" },
  { key: "immCd4MinusCd8Plus", label: "CD4–CD8+", ref: "18–45" },
  { key: "immCd4Cd8Ratio", label: "CD4+/CD8+", ref: "0,6–2,3" },
  { key: "immCd3MinusCd8Plus", label: "CD3–CD8+", ref: "0–1" },
  { key: "immCd4MinusCd8Plus2", label: "CD4–CD8+ (2)", ref: "0–1" },
  { key: "immCd19", label: "CD19+", ref: "7–20" },
  { key: "immCd16Cd56", label: "CD16+CD56+", ref: "5–25" },
  { key: "immCd3Cd16Cd56", label: "CD3+CD16+CD56+", ref: "0–5" },
  { key: "immCd3Cd25", label: "CD3+CD25+", ref: "—" },
  { key: "immCd8Hla", label: "CD8+HLA-DR+", ref: "—" },
  { key: "immCd19Cd27Igd", label: "CD19+CD27+IgD−", ref: "—" },
  { key: "immLeukocytes", label: "Leukotsitlar (*10⁹)", ref: "4–9" },
  { key: "immLymphocytesPct", label: "Limfotsitlar, %", ref: "19–37" },
  { key: "immIgg", label: "IgG, g/l", ref: "7,2–16,3" },
  { key: "immIgm", label: "IgM, g/l", ref: "1,9–5,3" },
  { key: "immIga", label: "IgA, g/l", ref: "0,6–2,0" }
];

const pcrRows: LabRow[] = [
  { key: "pcrChlamydia", label: "Xlamidiya (Chlamydia trachomatis)", ref: "norma: aniqlanmadi" },
  { key: "pcrUreaplasma", label: "Ureaplazma (Ureaplasma urealyticum)", ref: "norma: aniqlanmadi" },
  { key: "pcrMycoplasmaHominis", label: "Mikoplazma (Mycoplasma hominis)", ref: "norma: aniqlanmadi" },
  { key: "pcrMycoplasmaGenitalium", label: "Mikoplazma (Mycoplasma genitalium)", ref: "norma: aniqlanmadi" },
  { key: "pcrHsv", label: "Gerpes (HSV 1/2)", ref: "norma: aniqlanmadi" },
  { key: "pcrCmv", label: "Sitomegalovirus (CMV hominis)", ref: "norma: aniqlanmadi" },
  { key: "pcrGonorrhea", label: "Gonoreya (Neisseria gonorrhoeae)", ref: "norma: aniqlanmadi" },
  { key: "pcrTrichomonas", label: "Trichomonada (Trichomonas vaginalis)", ref: "norma: aniqlanmadi" },
  { key: "pcrGardnerella", label: "Gardnerella (Gardnerella vaginalis)", ref: "norma: aniqlanmadi" },
  { key: "pcrCandida", label: "Kandida (Candida albicans)", ref: "norma: aniqlanmadi" },
  { key: "pcrHpvHigh", label: "HPV infeksiyasi (HPV) yuqori onkogenik xavfi", ref: "norma: aniqlanmadi" },
  { key: "pcrHpvLow", label: "HPV infeksiyasi (HPV) past onkogenik xavfi", ref: "norma: aniqlanmadi" },
  { key: "pcrStreptococcus", label: "Streptokokk (Streptococcus species)", ref: "norma: aniqlanmadi" }
];

const serologyReference = [
  { label: "O'tkir infeksiyaning erta bosqichi", igg: "+", igm: "–" },
  { label: "O'tkir infeksiya yoki surunkali infeksiya kuchayishi", igg: "+", igm: "+" },
  { label: "Immunitet holati", igg: "+", igm: "–" },
  { label: "Xavf guruhi (infeksiya yo'q, immunitet yo'q)", igg: "–", igm: "–" }
];

const serologyRows = [
  {
    label: "O'tkir infeksiyaning erta bosqichi",
    iggKey: "serologyEarlyIgg",
    igmKey: "serologyEarlyIgm"
  },
  {
    label: "O'tkir infeksiya yoki surunkali infeksiya kuchayishi",
    iggKey: "serologyAcuteIgg",
    igmKey: "serologyAcuteIgm"
  },
  {
    label: "Immunitet holati",
    iggKey: "serologyImmunityIgg",
    igmKey: "serologyImmunityIgm"
  },
  {
    label: "Xavf guruhi (infeksiya yo'q, immunitet yo'q)",
    iggKey: "serologyRiskIgg",
    igmKey: "serologyRiskIgm"
  }
];

const labResultKeys = [
  ...oakRows,
  ...oamRows,
  ...bioRows,
  ...immunRows,
  ...pcrRows
].map((row) => row.key);

const serologySelectionKeys = serologyRows.flatMap((row) => [
  row.iggKey,
  row.igmKey
]);

const labConclusionKeys = [
  "oakConclusion",
  "oamConclusion",
  "bioConclusion",
  "immunConclusion",
  ...serologySelectionKeys,
  "serologyConclusion",
  "pcrConclusion"
];

const labFieldDefaults = Object.fromEntries(
  [...labResultKeys, ...labConclusionKeys].map((key) => [key, ""])
) as Record<string, string>;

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
  admissionDate: "",
  referralDiagnosis: "",
  primaryComplaints: "",
  primaryComplaintsDetails: "",
  generalComplaints: "",
  additionalComplaints: "",
  firstSymptomsDate: "",
  firstSymptomsDescription: "",
  symptomsCause: "",
  symptomsDynamics: "",
  priorDiagnosticsTreatment: "",
  clinicalPresentation: "",
  mentalState: "",
  generalCondition: "",
  bodyType: "",
  gait: "",
  skinCondition: "",
  bodyTemp: "",
  heartRate: "",
  bloodPressure: "",
  spo2: "",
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
  examDate: "",
  examDoctor: "",
  doctorComment: "",
  ...labFieldDefaults,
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
  [],
  [],
  [],
  [],
  [],
  []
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
      return "Avto-saqlash yoqilgan";
    }
    return `Oxirgi saqlangan vaqt: ${savedAt}`;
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
        nextErrors[field] = "Majburiy maydon";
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

  const renderLabTable = (rows: LabRow[], showUnit: boolean) => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
              <th className="py-2 pr-3">Ko'rsatkich</th>
              <th className="py-2 pr-3">Natija</th>
              {showUnit ? <th className="py-2 pr-3">O'lchov birligi</th> : null}
              <th className="py-2">Referens qiymatlar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/40">
            {rows.map((row) => {
              const hasError = Boolean(errors[row.key]);
              return (
                <tr key={row.key} className="align-top">
                  <td className="py-3 pr-3 text-text-primary">{row.label}</td>
                  <td className="py-3 pr-3">
                    <input
                      type="text"
                      value={(formData[row.key] as string) || ""}
                      onChange={(event) =>
                        updateField(row.key, event.target.value)
                      }
                      className={`w-full rounded-lg border px-3 py-2 text-sm ${
                        hasError ? "border-red-400" : "border-black/10"
                      } bg-white/70`}
                    />
                    {hasError ? (
                      <p className="mt-1 text-xs text-red-500">
                        {errors[row.key]}
                      </p>
                    ) : null}
                  </td>
                  {showUnit ? (
                    <td className="py-3 pr-3 text-text-muted">
                      {row.unit || "—"}
                    </td>
                  ) : null}
                  <td className="py-3 text-text-muted">{row.ref || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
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
      alert("Ma'lumotlar AI diagnostikaga yuborildi.");
    } else {
      setCurrentStep(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addMedicalImages = (files: FileList) => {
    if (!formData.imageType || typeof formData.imageType !== "string") {
      setErrors((prev) => ({
        ...prev,
        imageType: "Yuklashdan oldin tasvir turini tanlang."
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
            title="Bemorning pasport ma'lumotlari"
            description="Aniq demografik ma'lumotlar AI tahlilini yanada ishonchli qiladi."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <TextInput
                label="To'liq ism-familiya (F.I.Sh.)"
                name="fullName"
                required
                value={formData.fullName as string}
                onChange={(value) => updateField("fullName", value)}
                error={errors.fullName}
              />
              <div className="grid gap-4">
                <div className="text-sm font-medium text-text-primary">
                  Tug'ilgan sana <span className="text-medical-green">*</span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <SelectInput
                    label="Kun"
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
                    label="Oy"
                    name="dobMonth"
                    required
                    value={formData.dobMonth as string}
                    onChange={(value) => updateField("dobMonth", value)}
                    options={[
                      "Yan",
                      "Fev",
                      "Mar",
                      "Apr",
                      "May",
                      "Iyun",
                      "Iyul",
                      "Avg",
                      "Sen",
                      "Okt",
                      "Noy",
                      "Dek"
                    ].map((month, index) => ({
                      label: month,
                      value: `${index + 1}`
                    }))}
                    error={errors.dobMonth}
                  />
                  <SelectInput
                    label="Yil"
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
                label="Millati"
                name="nationality"
                required
                value={formData.nationality as string}
                onChange={(value) => updateField("nationality", value)}
                error={errors.nationality}
              />
              <TextInput
                label="Kasbi"
                name="profession"
                required
                value={formData.profession as string}
                onChange={(value) => updateField("profession", value)}
                error={errors.profession}
              />
              <TextInput
                label="Ish joyi"
                name="workplace"
                required
                value={formData.workplace as string}
                onChange={(value) => updateField("workplace", value)}
                error={errors.workplace}
              />
              <TextInput
                label="Lavozimi"
                name="jobPosition"
                required
                value={formData.jobPosition as string}
                onChange={(value) => updateField("jobPosition", value)}
                error={errors.jobPosition}
              />
              <TextInput
                label="Uy manzili"
                name="address"
                required
                value={formData.address as string}
                onChange={(value) => updateField("address", value)}
                error={errors.address}
              />
              <TextInput
                label="Qabul vaqti"
                name="visitDateTime"
                type="datetime-local"
                required
                value={formData.visitDateTime as string}
                onChange={(value) => updateField("visitDateTime", value)}
                error={errors.visitDateTime}
              />
              <div className="md:col-span-2">
                <Textarea
                  label="Qabul paytidagi asosiy shikoyatlar"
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
            title="Umumiy ko‘rik"
            description="Bemorning umumiy holati va asosiy ko‘rsatkichlarini kiriting."
          >
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <RadioGroup
                  label="Ong holati"
                  name="mentalState"
                  required
                  value={formData.mentalState as string}
                  onChange={(value) => updateField("mentalState", value)}
                  options={[
                    { label: "Aniq", value: "Aniq" },
                    { label: "Chalkash", value: "Chalkash" },
                    { label: "Hushsiz", value: "Hushsiz" }
                  ]}
                  error={errors.mentalState}
                />
                <RadioGroup
                  label="Holati"
                  name="generalCondition"
                  required
                  value={formData.generalCondition as string}
                  onChange={(value) => updateField("generalCondition", value)}
                  options={[
                    { label: "Faol", value: "Faol" },
                    { label: "Majburiy", value: "Majburiy" },
                    { label: "Passiv", value: "Passiv" }
                  ]}
                  error={errors.generalCondition}
                />
                <RadioGroup
                  label="Tana tuzilishi"
                  name="bodyType"
                  required
                  value={formData.bodyType as string}
                  onChange={(value) => updateField("bodyType", value)}
                  options={[
                    { label: "Normostenik", value: "Normostenik" },
                    { label: "Astenik", value: "Astenik" },
                    { label: "Gipertenik", value: "Gipertenik" }
                  ]}
                  error={errors.bodyType}
                />
                <RadioGroup
                  label="Yurishi"
                  name="gait"
                  required
                  value={formData.gait as string}
                  onChange={(value) => updateField("gait", value)}
                  options={[
                    { label: "Normal", value: "Normal" },
                    { label: "Buzilgan", value: "Buzilgan" }
                  ]}
                  error={errors.gait}
                />
                <div className="md:col-span-2">
                  <Textarea
                    label="Teri"
                    name="skinCondition"
                    required
                    rows={3}
                    value={formData.skinCondition as string}
                    onChange={(value) => updateField("skinCondition", value)}
                    error={errors.skinCondition}
                    placeholder="Rangi, namligi, toshmalar, oqarish/siyanoz."
                  />
                </div>
                <TextInput
                  label="t — tana harorati"
                  name="bodyTemp"
                  required
                  value={formData.bodyTemp as string}
                  onChange={(value) => updateField("bodyTemp", value)}
                  error={errors.bodyTemp}
                  placeholder="°C"
                />
                <TextInput
                  label="ChSS — yurak urish chastotasi"
                  name="heartRate"
                  required
                  value={formData.heartRate as string}
                  onChange={(value) => updateField("heartRate", value)}
                  error={errors.heartRate}
                  placeholder="ur./min"
                />
                <TextInput
                  label="AD — arterial bosim"
                  name="bloodPressure"
                  required
                  value={formData.bloodPressure as string}
                  onChange={(value) => updateField("bloodPressure", value)}
                  error={errors.bloodPressure}
                  placeholder="mmHg"
                />
                <TextInput
                  label="SpO₂ — qonning kislorod bilan to‘yinish darajasi"
                  name="spo2"
                  required
                  value={formData.spo2 as string}
                  onChange={(value) => updateField("spo2", value)}
                  error={errors.spo2}
                  placeholder="%"
                />
              </div>
            </div>
          </Card>
        );
      case 2:
        return (
          <Card
            title="Klinikaga murojaat"
            description="Shikoyatlar va klinik belgilar bo'yicha ma'lumotlarni kiriting."
          >
            <div className="space-y-6">
              <TextInput
                label="Klinikaga qabul qilingan sana (ixtiyoriy)"
                name="admissionDate"
                value={formData.admissionDate as string}
                onChange={(value) => updateField("admissionDate", value)}
                error={errors.admissionDate}
                placeholder="dd.mm.yyyy"
              />
              <TextInput
                label="Yo'naltiruvchi muassasaning tashxisi"
                name="referralDiagnosis"
                required
                value={formData.referralDiagnosis as string}
                onChange={(value) => updateField("referralDiagnosis", value)}
                error={errors.referralDiagnosis}
                placeholder="Yo'naltiruvchi tashkilot qo'ygan dastlabki tashxis."
              />
              <Textarea
                label="Asosiy shikoyatlar"
                name="primaryComplaints"
                required
                rows={3}
                value={formData.primaryComplaints as string}
                onChange={(value) => updateField("primaryComplaints", value)}
                error={errors.primaryComplaints}
                placeholder="Muhimlik tartibida 1–3 shikoyat."
              />
              <Textarea
                label="Asosiy shikoyatlarning batafsilligi"
                name="primaryComplaintsDetails"
                required
                rows={4}
                value={formData.primaryComplaintsDetails as string}
                onChange={(value) => updateField("primaryComplaintsDetails", value)}
                error={errors.primaryComplaintsDetails}
                placeholder="Boshlanishi, xarakteri, joyi, intensivligi, davomiyligi va hk."
              />
              <Textarea
                label="Umumiy shikoyatlar va batafsilligi"
                name="generalComplaints"
                required
                rows={4}
                value={formData.generalComplaints as string}
                onChange={(value) => updateField("generalComplaints", value)}
                error={errors.generalComplaints}
                placeholder="Nonspesifik belgilar va dinamika."
              />
              <Textarea
                label="Qo'shimcha tushuntirishli shikoyatlar"
                name="additionalComplaints"
                required
                rows={3}
                value={formData.additionalComplaints as string}
                onChange={(value) => updateField("additionalComplaints", value)}
                error={errors.additionalComplaints}
                placeholder="Allergiya va dori bog'liqliklari."
              />
              <TextInput
                label="Qachon birinchi shikoyatlar paydo bo'lgan"
                name="firstSymptomsDate"
                required
                value={formData.firstSymptomsDate as string}
                onChange={(value) => updateField("firstSymptomsDate", value)}
                error={errors.firstSymptomsDate}
                placeholder="Aniq sana yoki taxminiy muddat."
              />
              <TextInput
                label="Qanday shikoyatlar birinchi bo'lib paydo bo'lgan"
                name="firstSymptomsDescription"
                required
                value={formData.firstSymptomsDescription as string}
                onChange={(value) => updateField("firstSymptomsDescription", value)}
                error={errors.firstSymptomsDescription}
                placeholder="Boshlanishdagi yetakchi belgi."
              />
              <TextInput
                label="Belgilarning paydo bo'lishiga nima sabab bo'lgan"
                name="symptomsCause"
                required
                value={formData.symptomsCause as string}
                onChange={(value) => updateField("symptomsCause", value)}
                error={errors.symptomsCause}
                placeholder="Infeksiya, jarohat, dori, yuklanish."
              />
              <Textarea
                label="Belgilarning dinamikasi"
                name="symptomsDynamics"
                required
                rows={3}
                value={formData.symptomsDynamics as string}
                onChange={(value) => updateField("symptomsDynamics", value)}
                error={errors.symptomsDynamics}
                placeholder="Progress/remissiya, yangi belgilar."
              />
              <Textarea
                label="Tashxislar, tekshiruvlar va davolanish"
                name="priorDiagnosticsTreatment"
                required
                rows={3}
                value={formData.priorDiagnosticsTreatment as string}
                onChange={(value) => updateField("priorDiagnosticsTreatment", value)}
                error={errors.priorDiagnosticsTreatment}
                placeholder="Oldingi tekshiruv va davolashlar."
              />
              <Textarea
                label="Murojaat paytidagi klinik ko'rinishlar"
                name="clinicalPresentation"
                required
                rows={3}
                value={formData.clinicalPresentation as string}
                onChange={(value) => updateField("clinicalPresentation", value)}
                error={errors.clinicalPresentation}
                placeholder="Joriy belgilar qisqacha."
              />
            </div>
          </Card>
        );
      case 3:
        return (
          <Card
            title="Hayot anamnezi"
            description="Hayot tarixi va anamnez bo'yicha ma'lumotlarni kiriting."
          >
            <div className="space-y-6">
              <Textarea
                label="Surunkali intoksikatsiyalar (yomon odatlar)"
                name="chronicIntoxication"
                required
                rows={3}
                value={formData.chronicIntoxication as string}
                onChange={(value) => updateField("chronicIntoxication", value)}
                error={errors.chronicIntoxication}
                placeholder="Chekish, spirtli ichimliklar, giyohvandlar."
              />
              <Textarea
                label="Irsiy anamnez"
                name="hereditaryAnamnesis"
                required
                rows={3}
                value={formData.hereditaryAnamnesis as string}
                onChange={(value) => updateField("hereditaryAnamnesis", value)}
                error={errors.hereditaryAnamnesis}
                placeholder="Yaqin qarindoshlar kasalliklari."
              />
              <Textarea
                label="Allergologik anamnez"
                name="allergicAnamnesis"
                required
                rows={3}
                value={formData.allergicAnamnesis as string}
                onChange={(value) => updateField("allergicAnamnesis", value)}
                error={errors.allergicAnamnesis}
                placeholder="Dori va oziq-ovqat allergiyalari."
              />
              <Textarea
                label="O'tkazilgan kasalliklar / operatsiyalar / emlashlar"
                name="pastIllnessesVaccinations"
                required
                rows={3}
                value={formData.pastIllnessesVaccinations as string}
                onChange={(value) =>
                  updateField("pastIllnessesVaccinations", value)
                }
                error={errors.pastIllnessesVaccinations}
                placeholder="Muhim kasalliklar, operatsiyalar, emlashlar."
              />
            </div>
          </Card>
        );
      case 4:
        return (
          <div className="space-y-10">
            <Card
              title="Nafas olish tizimi"
              description="Yo'tal xususiyati, balg'am, og'riq va nafas qisishini qayd eting."
            >
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <RadioGroup
                    label="Yo'tal turi"
                    name="coughType"
                    required
                    value={formData.coughType as string}
                    onChange={(value) => updateField("coughType", value)}
                    options={[
                      { label: "Quruq", value: "Quruq" },
                      { label: "Balg'amli", value: "Balg'amli" }
                    ]}
                    error={errors.coughType}
                  />
                  <CheckboxGroup
                    label="Yo'tal vaqti"
                    name="coughTime"
                    required
                    values={(formData.coughTime as string[]) || []}
                    onChange={(values) => updateField("coughTime", values)}
                    options={[
                      { label: "Ertalab", value: "Ertalab" },
                      { label: "Kechqurun", value: "Kechqurun" },
                      { label: "Tunda", value: "Tunda" }
                    ]}
                    error={errors.coughTime}
                  />
                  <RadioGroup
                    label="Davomiyligi"
                    name="coughDuration"
                    required
                    value={formData.coughDuration as string}
                    onChange={(value) => updateField("coughDuration", value)}
                    options={[
                      { label: "Doimiy", value: "Doimiy" },
                      { label: "Davriy", value: "Davriy" }
                    ]}
                    error={errors.coughDuration}
                  />
                  <TextInput
                    label="Kuchliligi va xususiyati"
                    name="coughIntensity"
                    required
                    value={formData.coughIntensity as string}
                    onChange={(value) => updateField("coughIntensity", value)}
                    error={errors.coughIntensity}
                  />
                </div>
                <Textarea
                  label="Qo'zg'atuvchi omillar"
                  name="coughTriggers"
                  required
                  value={formData.coughTriggers as string}
                  onChange={(value) => updateField("coughTriggers", value)}
                  error={errors.coughTriggers}
                  placeholder="Holat, ovqatdan keyin, sovuq havo ta'siri..."
                />
                <Accordion title="Balg'am tafsilotlari" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                      label="Kunlik miqdor"
                      name="sputumDailyAmount"
                      required
                      value={formData.sputumDailyAmount as string}
                      onChange={(value) => updateField("sputumDailyAmount", value)}
                      error={errors.sputumDailyAmount}
                    />
                    <TextInput
                      label="Balg'am chiqishi"
                      name="sputumExpectoration"
                      required
                      value={formData.sputumExpectoration as string}
                      onChange={(value) => updateField("sputumExpectoration", value)}
                      error={errors.sputumExpectoration}
                    />
                    <TextInput
                      label="Hidi"
                      name="sputumSmell"
                      required
                      value={formData.sputumSmell as string}
                      onChange={(value) => updateField("sputumSmell", value)}
                      error={errors.sputumSmell}
                    />
                    <TextInput
                      label="Qotishi"
                      name="sputumConsistency"
                      required
                      value={formData.sputumConsistency as string}
                      onChange={(value) => updateField("sputumConsistency", value)}
                      error={errors.sputumConsistency}
                    />
                    <div className="md:col-span-2">
                      <TextInput
                        label="Qavatlanish ta'rifi"
                        name="sputumLayering"
                        required
                        value={formData.sputumLayering as string}
                        onChange={(value) => updateField("sputumLayering", value)}
                        error={errors.sputumLayering}
                      />
                    </div>
                  </div>
                </Accordion>
                <Accordion title="Gemoptiziya (qon aralash balg'am)" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-3">
                    <TextInput
                      label="Miqdori"
                      name="hemoptysisAmount"
                      required
                      value={formData.hemoptysisAmount as string}
                      onChange={(value) => updateField("hemoptysisAmount", value)}
                      error={errors.hemoptysisAmount}
                    />
                    <TextInput
                      label="Rangi"
                      name="hemoptysisColor"
                      required
                      value={formData.hemoptysisColor as string}
                      onChange={(value) => updateField("hemoptysisColor", value)}
                      error={errors.hemoptysisColor}
                    />
                    <TextInput
                      label="Tez-tezligi"
                      name="hemoptysisFrequency"
                      required
                      value={formData.hemoptysisFrequency as string}
                      onChange={(value) => updateField("hemoptysisFrequency", value)}
                      error={errors.hemoptysisFrequency}
                    />
                  </div>
                </Accordion>
                <Accordion title="Ko'krak og'rig'i" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                      label="Turi"
                      name="chestPainTypeResp"
                      required
                      value={formData.chestPainTypeResp as string}
                      onChange={(value) => updateField("chestPainTypeResp", value)}
                      error={errors.chestPainTypeResp}
                    />
                    <TextInput
                      label="Joylashuvi"
                      name="chestPainLocationResp"
                      required
                      value={formData.chestPainLocationResp as string}
                      onChange={(value) =>
                        updateField("chestPainLocationResp", value)
                      }
                      error={errors.chestPainLocationResp}
                    />
                    <TextInput
                      label="Nafas/yo'tal bilan bog'liqligi"
                      name="chestPainRelationResp"
                      required
                      value={formData.chestPainRelationResp as string}
                      onChange={(value) =>
                        updateField("chestPainRelationResp", value)
                      }
                      error={errors.chestPainRelationResp}
                    />
                    <TextInput
                      label="Tarqalishi"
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
                        label="Yengillashtiruvchi va kuchaytiruvchi omillar"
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
                <Accordion title="Nafas qisishi" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                      label="Tinch holatda / yuklamada"
                      name="dyspneaRestExertionResp"
                      required
                      value={formData.dyspneaRestExertionResp as string}
                      onChange={(value) =>
                        updateField("dyspneaRestExertionResp", value)
                      }
                      error={errors.dyspneaRestExertionResp}
                    />
                    <SelectInput
                      label="Turi"
                      name="dyspneaTypeResp"
                      required
                      value={formData.dyspneaTypeResp as string}
                      onChange={(value) => updateField("dyspneaTypeResp", value)}
                      options={[
                        { label: "Inspirator", value: "Inspirator" },
                        { label: "Ekspirator", value: "Ekspirator" },
                        { label: "Aralash", value: "Aralash" }
                      ]}
                      error={errors.dyspneaTypeResp}
                    />
                    <div className="md:col-span-2">
                      <Textarea
                        label="Hamroh alomatlar"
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

            <Card
              title="Yurak-qon tomir tizimi"
              description="Kardiologik alomatlar va ularning tafsilotlarini kiriting."
            >
              <div className="space-y-6">
                <Accordion title="Nafas qisishi" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                      label="Tinch holatda / yuklamada"
                      name="dyspneaRestExertionCardio"
                      required
                      value={formData.dyspneaRestExertionCardio as string}
                      onChange={(value) =>
                        updateField("dyspneaRestExertionCardio", value)
                      }
                      error={errors.dyspneaRestExertionCardio}
                    />
                    <SelectInput
                      label="Turi"
                      name="dyspneaTypeCardio"
                      required
                      value={formData.dyspneaTypeCardio as string}
                      onChange={(value) => updateField("dyspneaTypeCardio", value)}
                      options={[
                        { label: "Inspirator", value: "Inspirator" },
                        { label: "Ekspirator", value: "Ekspirator" },
                        { label: "Aralash", value: "Aralash" }
                      ]}
                      error={errors.dyspneaTypeCardio}
                    />
                    <div className="md:col-span-2">
                      <Textarea
                        label="Hamroh alomatlar"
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
                <Accordion title="Ko'krak og'rig'i" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                      label="Turi"
                      name="chestPainTypeCardio"
                      required
                      value={formData.chestPainTypeCardio as string}
                      onChange={(value) => updateField("chestPainTypeCardio", value)}
                      error={errors.chestPainTypeCardio}
                    />
                    <TextInput
                      label="Joylashuvi"
                      name="chestPainLocationCardio"
                      required
                      value={formData.chestPainLocationCardio as string}
                      onChange={(value) =>
                        updateField("chestPainLocationCardio", value)
                      }
                      error={errors.chestPainLocationCardio}
                    />
                    <TextInput
                      label="Nafas/yo'tal bilan bog'liqligi"
                      name="chestPainRelationCardio"
                      required
                      value={formData.chestPainRelationCardio as string}
                      onChange={(value) =>
                        updateField("chestPainRelationCardio", value)
                      }
                      error={errors.chestPainRelationCardio}
                    />
                    <TextInput
                      label="Tarqalishi"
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
                        label="Yengillashtiruvchi va kuchaytiruvchi omillar"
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
                <Accordion title="Yurak urishining tezlashuvi" defaultOpen>
                  <div className="grid gap-6 md:grid-cols-3">
                    <TextInput
                      label="Tez-tezligi"
                      name="palpitationsFrequency"
                      required
                      value={formData.palpitationsFrequency as string}
                      onChange={(value) =>
                        updateField("palpitationsFrequency", value)
                      }
                      error={errors.palpitationsFrequency}
                    />
                    <TextInput
                      label="Qo'zg'atuvchilar"
                      name="palpitationsTriggers"
                      required
                      value={formData.palpitationsTriggers as string}
                      onChange={(value) =>
                        updateField("palpitationsTriggers", value)
                      }
                      error={errors.palpitationsTriggers}
                    />
                    <TextInput
                      label="Hamroh alomatlar"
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
                    label="Periferik shish"
                    name="peripheralEdema"
                    required
                    value={formData.peripheralEdema as string}
                    onChange={(value) => updateField("peripheralEdema", value)}
                    error={errors.peripheralEdema}
                  />
                  <TextInput
                    label="Bosh og'rig'i"
                    name="headacheCardio"
                    required
                    value={formData.headacheCardio as string}
                    onChange={(value) => updateField("headacheCardio", value)}
                    error={errors.headacheCardio}
                  />
                </div>
              </div>
            </Card>

            <Card
              title="Ovqat hazm qilish tizimi"
              description="Ovqat hazm qilish tizimiga oid shikoyatlar va alomatlarni kiriting."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Ishtaha o'zgarishi"
                  name="appetiteChanges"
                  required
                  value={formData.appetiteChanges as string}
                  onChange={(value) => updateField("appetiteChanges", value)}
                  error={errors.appetiteChanges}
                />
                <TextInput
                  label="Chanqoqlik va suyuqlik qabul qilish"
                  name="thirstIntake"
                  required
                  value={formData.thirstIntake as string}
                  onChange={(value) => updateField("thirstIntake", value)}
                  error={errors.thirstIntake}
                />
                <TextInput
                  label="Ta'm sezish o'zgarishi"
                  name="tasteChanges"
                  required
                  value={formData.tasteChanges as string}
                  onChange={(value) => updateField("tasteChanges", value)}
                  error={errors.tasteChanges}
                />
                <TextInput
                  label="Og'izdan yomon hid"
                  name="badBreath"
                  required
                  value={formData.badBreath as string}
                  onChange={(value) => updateField("badBreath", value)}
                  error={errors.badBreath}
                />
                <TextInput
                  label="Yutishda qiyinchilik"
                  name="swallowingDifficulty"
                  required
                  value={formData.swallowingDifficulty as string}
                  onChange={(value) =>
                    updateField("swallowingDifficulty", value)
                  }
                  error={errors.swallowingDifficulty}
                />
                <TextInput
                  label="So'lak ajralishi"
                  name="salivation"
                  required
                  value={formData.salivation as string}
                  onChange={(value) => updateField("salivation", value)}
                  error={errors.salivation}
                />
                <TextInput
                  label="Kekirish"
                  name="belching"
                  required
                  value={formData.belching as string}
                  onChange={(value) => updateField("belching", value)}
                  error={errors.belching}
                />
                <TextInput
                  label="Zarda"
                  name="heartburn"
                  required
                  value={formData.heartburn as string}
                  onChange={(value) => updateField("heartburn", value)}
                  error={errors.heartburn}
                />
                <TextInput
                  label="Ko'ngil aynishi"
                  name="nausea"
                  required
                  value={formData.nausea as string}
                  onChange={(value) => updateField("nausea", value)}
                  error={errors.nausea}
                />
                <TextInput
                  label="Qusish (tafsil)"
                  name="vomitingDetails"
                  required
                  value={formData.vomitingDetails as string}
                  onChange={(value) => updateField("vomitingDetails", value)}
                  error={errors.vomitingDetails}
                />
                <TextInput
                  label="Qorin og'rig'i turi"
                  name="abdominalPainType"
                  required
                  value={formData.abdominalPainType as string}
                  onChange={(value) => updateField("abdominalPainType", value)}
                  error={errors.abdominalPainType}
                />
                <TextInput
                  label="Qorin og'rig'i joyi"
                  name="abdominalPainLocation"
                  required
                  value={formData.abdominalPainLocation as string}
                  onChange={(value) =>
                    updateField("abdominalPainLocation", value)
                  }
                  error={errors.abdominalPainLocation}
                />
                <TextInput
                  label="Ovqatlanish bilan bog'liqligi"
                  name="abdominalPainRelation"
                  required
                  value={formData.abdominalPainRelation as string}
                  onChange={(value) =>
                    updateField("abdominalPainRelation", value)
                  }
                  error={errors.abdominalPainRelation}
                />
                <TextInput
                  label="Tarqalishi"
                  name="abdominalPainRadiation"
                  required
                  value={formData.abdominalPainRadiation as string}
                  onChange={(value) =>
                    updateField("abdominalPainRadiation", value)
                  }
                  error={errors.abdominalPainRadiation}
                />
                <TextInput
                  label="Yengillashtiruvchi/kuchaytiruvchi omillar"
                  name="abdominalPainFactors"
                  required
                  value={formData.abdominalPainFactors as string}
                  onChange={(value) =>
                    updateField("abdominalPainFactors", value)
                  }
                  error={errors.abdominalPainFactors}
                />
                <TextInput
                  label="Qorin dam bo'lishi"
                  name="bloating"
                  required
                  value={formData.bloating as string}
                  onChange={(value) => updateField("bloating", value)}
                  error={errors.bloating}
                />
                <TextInput
                  label="Ich ketishi/qotishi o'zgarishi"
                  name="bowelChanges"
                  required
                  value={formData.bowelChanges as string}
                  onChange={(value) => updateField("bowelChanges", value)}
                  error={errors.bowelChanges}
                />
                <TextInput
                  label="Najas xususiyatlari"
                  name="stoolCharacteristics"
                  required
                  value={formData.stoolCharacteristics as string}
                  onChange={(value) =>
                    updateField("stoolCharacteristics", value)
                  }
                  error={errors.stoolCharacteristics}
                />
                <TextInput
                  label="Anal soha alomatlari"
                  name="analSymptoms"
                  required
                  value={formData.analSymptoms as string}
                  onChange={(value) => updateField("analSymptoms", value)}
                  error={errors.analSymptoms}
                />
              </div>
            </Card>

            <Card
              title="Siydik chiqarish tizimi"
              description="Buyrak va siydik yo'llari shikoyatlarini kiriting."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Bel sohasidagi og'riq"
                  name="flankPain"
                  required
                  value={formData.flankPain as string}
                  onChange={(value) => updateField("flankPain", value)}
                  error={errors.flankPain}
                />
                <TextInput
                  label="Siydik chiqarishda qiyinchilik"
                  name="urinationDifficulty"
                  required
                  value={formData.urinationDifficulty as string}
                  onChange={(value) =>
                    updateField("urinationDifficulty", value)
                  }
                  error={errors.urinationDifficulty}
                />
                <TextInput
                  label="Og'riqli siyish"
                  name="painfulUrination"
                  required
                  value={formData.painfulUrination as string}
                  onChange={(value) => updateField("painfulUrination", value)}
                  error={errors.painfulUrination}
                />
                <TextInput
                  label="Siyish tez-tezligi (tunda)"
                  name="urinationFrequency"
                  required
                  value={formData.urinationFrequency as string}
                  onChange={(value) =>
                    updateField("urinationFrequency", value)
                  }
                  error={errors.urinationFrequency}
                />
                <TextInput
                  label="Kunlik siydik miqdori"
                  name="dailyUrineVolume"
                  required
                  value={formData.dailyUrineVolume as string}
                  onChange={(value) => updateField("dailyUrineVolume", value)}
                  error={errors.dailyUrineVolume}
                />
                <TextInput
                  label="Siydik rangi"
                  name="urineColor"
                  required
                  value={formData.urineColor as string}
                  onChange={(value) => updateField("urineColor", value)}
                  error={errors.urineColor}
                />
                <TextInput
                  label="Siydik tuta olmaslik"
                  name="incontinence"
                  required
                  value={formData.incontinence as string}
                  onChange={(value) => updateField("incontinence", value)}
                  error={errors.incontinence}
                />
              </div>
            </Card>

            <Card
              title="Endokrin tizim"
              description="Gormonlarga oid alomatlar va umumiy o'zgarishlarni kiriting."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Asabiylik / kayfiyat o'zgarishi"
                  name="nervousnessMood"
                  required
                  value={formData.nervousnessMood as string}
                  onChange={(value) => updateField("nervousnessMood", value)}
                  error={errors.nervousnessMood}
                />
                <TextInput
                  label="Tana proporsiyalari"
                  name="bodyProportions"
                  required
                  value={formData.bodyProportions as string}
                  onChange={(value) => updateField("bodyProportions", value)}
                  error={errors.bodyProportions}
                />
                <TextInput
                  label="Vazn o'zgarishi"
                  name="weightChange"
                  required
                  value={formData.weightChange as string}
                  onChange={(value) => updateField("weightChange", value)}
                  error={errors.weightChange}
                />
                <TextInput
                  label="Teri o'zgarishlari"
                  name="skinChanges"
                  required
                  value={formData.skinChanges as string}
                  onChange={(value) => updateField("skinChanges", value)}
                  error={errors.skinChanges}
                />
                <TextInput
                  label="Jinsiy funksiyasi"
                  name="sexualFunction"
                  required
                  value={formData.sexualFunction as string}
                  onChange={(value) => updateField("sexualFunction", value)}
                  error={errors.sexualFunction}
                />
                <TextInput
                  label="Soch/tuk o'sishi o'zgarishi"
                  name="hairGrowthChanges"
                  required
                  value={formData.hairGrowthChanges as string}
                  onChange={(value) =>
                    updateField("hairGrowthChanges", value)
                  }
                  error={errors.hairGrowthChanges}
                />
                <TextInput
                  label="Haddan tashqari chanqoq"
                  name="excessiveThirst"
                  required
                  value={formData.excessiveThirst as string}
                  onChange={(value) => updateField("excessiveThirst", value)}
                  error={errors.excessiveThirst}
                />
              </div>
            </Card>

            <Card
              title="Suyak-mushak tizimi"
              description="Og'riq, shish va qotishni qayd eting."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Suyak va bo'g'im og'rig'i"
                  name="boneJointPain"
                  required
                  value={formData.boneJointPain as string}
                  onChange={(value) => updateField("boneJointPain", value)}
                  error={errors.boneJointPain}
                />
                <TextInput
                  label="Shish"
                  name="swelling"
                  required
                  value={formData.swelling as string}
                  onChange={(value) => updateField("swelling", value)}
                  error={errors.swelling}
                />
                <TextInput
                  label="Qizarish"
                  name="redness"
                  required
                  value={formData.redness as string}
                  onChange={(value) => updateField("redness", value)}
                  error={errors.redness}
                />
                <TextInput
                  label="Ertalabki qotish"
                  name="morningStiffness"
                  required
                  value={formData.morningStiffness as string}
                  onChange={(value) => updateField("morningStiffness", value)}
                  error={errors.morningStiffness}
                />
                <TextInput
                  label="Umurtqa og'rig'i"
                  name="spinePain"
                  required
                  value={formData.spinePain as string}
                  onChange={(value) => updateField("spinePain", value)}
                  error={errors.spinePain}
                />
              </div>
            </Card>

            <Card
              title="Asab tizimi"
              description="Nevrologik holat va klinik belgilarni kiriting."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <Textarea
                  label="Nevrologik shikoyatlar"
                  name="neurologicalComplaints"
                  required
                  value={formData.neurologicalComplaints as string}
                  onChange={(value) =>
                    updateField("neurologicalComplaints", value)
                  }
                  error={errors.neurologicalComplaints}
                />
                <Textarea
                  label="Ruhiy holat"
                  name="mentalStatus"
                  required
                  value={formData.mentalStatus as string}
                  onChange={(value) => updateField("mentalStatus", value)}
                  error={errors.mentalStatus}
                />
                <TextInput
                  label="Hush holati"
                  name="consciousness"
                  required
                  value={formData.consciousness as string}
                  onChange={(value) => updateField("consciousness", value)}
                  error={errors.consciousness}
                />
                <TextInput
                  label="Ko'z harakati"
                  name="eyeMovement"
                  required
                  value={formData.eyeMovement as string}
                  onChange={(value) => updateField("eyeMovement", value)}
                  error={errors.eyeMovement}
                />
                <TextInput
                  label="Qorachiq"
                  name="pupils"
                  required
                  value={formData.pupils as string}
                  onChange={(value) => updateField("pupils", value)}
                  error={errors.pupils}
                />
                <TextInput
                  label="Meningeal belgilar"
                  name="meningealSigns"
                  required
                  value={formData.meningealSigns as string}
                  onChange={(value) => updateField("meningealSigns", value)}
                  error={errors.meningealSigns}
                />
                <TextInput
                  label="Parez / falaj"
                  name="paresisParalysis"
                  required
                  value={formData.paresisParalysis as string}
                  onChange={(value) => updateField("paresisParalysis", value)}
                  error={errors.paresisParalysis}
                />
              </div>
            </Card>
          </div>
        );
      case 5:
        return (
          <div className="space-y-10">
            <Card
              title="Laboratoriya natijalari"
              description="Laboratoriya ma'lumotlarini quyidagi bo'limlarda to'ldiring."
            >
              <div className="text-sm text-text-muted">
                Laboratoriya ma'lumotlari
              </div>
            </Card>

            <Card title="Umumiy qon tahlili (OAK)">
              {renderLabTable(oakRows, true)}
              <Textarea
                label="Xulosa"
                name="oakConclusion"
                required
                rows={3}
                value={formData.oakConclusion as string}
                onChange={(value) => updateField("oakConclusion", value)}
                error={errors.oakConclusion}
                placeholder="Xulosani kiriting..."
              />
            </Card>

            <Card title="Umumiy siydik tahlili (OAM)">
              {renderLabTable(oamRows, true)}
              <Textarea
                label="Xulosa"
                name="oamConclusion"
                required
                rows={3}
                value={formData.oamConclusion as string}
                onChange={(value) => updateField("oamConclusion", value)}
                error={errors.oamConclusion}
                placeholder="Xulosani kiriting..."
              />
            </Card>

            <Card title="Qon biokimyosi">
              {renderLabTable(bioRows, true)}
              <Textarea
                label="Xulosa"
                name="bioConclusion"
                required
                rows={3}
                value={formData.bioConclusion as string}
                onChange={(value) => updateField("bioConclusion", value)}
                error={errors.bioConclusion}
                placeholder="Xulosani kiriting..."
              />
            </Card>

            <Card title="Immunologik tekshiruv">
              {renderLabTable(immunRows, false)}
              <Textarea
                label="Xulosa"
                name="immunConclusion"
                required
                rows={3}
                value={formData.immunConclusion as string}
                onChange={(value) => updateField("immunConclusion", value)}
                error={errors.immunConclusion}
                placeholder="Xulosani kiriting..."
              />
            </Card>

            <Card title="Serologik tekshiruv">
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
                        <th className="py-2 pr-3">Natijalarni talqin qilish</th>
                        <th className="py-2 pr-3">IgG</th>
                        <th className="py-2">IgM</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/40">
                      {serologyRows.map((row) => {
                        const iggValue = (formData[row.iggKey] as string) || "";
                        const igmValue = (formData[row.igmKey] as string) || "";

                        return (
                          <tr key={row.label}>
                            <td className="py-3 pr-3 text-text-primary">
                              {row.label}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="flex items-center gap-4 text-sm">
                                <label className="flex items-center gap-2">
                                  <input
                                    type="radio"
                                    name={`${row.iggKey}-group`}
                                    value="+"
                                    checked={iggValue === "+"}
                                    onChange={() => updateField(row.iggKey, "+")}
                                  />
                                  <span>+</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input
                                    type="radio"
                                    name={`${row.iggKey}-group`}
                                    value="–"
                                    checked={iggValue === "–"}
                                    onChange={() => updateField(row.iggKey, "–")}
                                  />
                                  <span>–</span>
                                </label>
                              </div>
                              {errors[row.iggKey] ? (
                                <p className="mt-1 text-xs text-red-500">
                                  {errors[row.iggKey]}
                                </p>
                              ) : null}
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-4 text-sm">
                                <label className="flex items-center gap-2">
                                  <input
                                    type="radio"
                                    name={`${row.igmKey}-group`}
                                    value="+"
                                    checked={igmValue === "+"}
                                    onChange={() => updateField(row.igmKey, "+")}
                                  />
                                  <span>+</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input
                                    type="radio"
                                    name={`${row.igmKey}-group`}
                                    value="–"
                                    checked={igmValue === "–"}
                                    onChange={() => updateField(row.igmKey, "–")}
                                  />
                                  <span>–</span>
                                </label>
                              </div>
                              {errors[row.igmKey] ? (
                                <p className="mt-1 text-xs text-red-500">
                                  {errors[row.igmKey]}
                                </p>
                              ) : null}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <Textarea
                  label="Xulosa"
                  name="serologyConclusion"
                  required
                  rows={3}
                  value={formData.serologyConclusion as string}
                  onChange={(value) => updateField("serologyConclusion", value)}
                  error={errors.serologyConclusion}
                  placeholder="Xulosani kiriting..."
                />
              </div>
            </Card>

            <Card title="PTSR usuli bilan mikroorganizmlarni aniqlash">
              {renderLabTable(pcrRows, false)}
              <Textarea
                label="Xulosa"
                name="pcrConclusion"
                required
                rows={3}
                value={formData.pcrConclusion as string}
                onChange={(value) => updateField("pcrConclusion", value)}
                error={errors.pcrConclusion}
                placeholder="Xulosani kiriting..."
              />
            </Card>
          </div>
        );
      case 6:
        return (
          <Card
            title="Tibbiy tasvirlarni yuklash"
            description="AI ko'rib chiqishi uchun zarur tasvirlarni biriktiring."
          >
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <TextInput
                  label="Tekshiruv sanasi"
                  name="examDate"
                  type="date"
                  required
                  value={formData.examDate as string}
                  onChange={(value) => updateField("examDate", value)}
                  error={errors.examDate}
                />
                <TextInput
                  label="Tekshiruvni bajargan shifokor"
                  name="examDoctor"
                  required
                  value={formData.examDoctor as string}
                  onChange={(value) => updateField("examDoctor", value)}
                  error={errors.examDoctor}
                />
              </div>
              <Textarea
                label="Shifokor sharhi"
                name="doctorComment"
                required
                rows={4}
                value={formData.doctorComment as string}
                onChange={(value) => updateField("doctorComment", value)}
                error={errors.doctorComment}
                placeholder="Tekshiruv natijalariga qisqa klinik izoh."
              />
              <ImageUpload
                imageType={formData.imageType as string}
                onTypeChange={(value) => updateField("imageType", value)}
                images={(formData.medicalImages as UploadedImage[]) || []}
                onAddImages={addMedicalImages}
                onRemoveImage={removeMedicalImage}
                error={errors.imageType}
              />
            </div>
            {errors.medicalImages ? (
              <p className="mt-3 text-xs text-red-500">
                {errors.medicalImages}
              </p>
            ) : null}
          </Card>
        );
      case 7:
        return null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative text-text-primary">
      {/* Background Decorative Blobs */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>

      <Header />
      <main className="mx-auto max-w-7xl px-6 py-12 relative z-10">
        <div className="glass-panel rounded-[32px] p-2 lg:p-4 shadow-2xl">
          <div className="bg-white/20 rounded-[28px] p-6 lg:p-10">
            <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
              <aside className="hidden lg:block">
                <div className="sticky top-24 z-20">
                  <Stepper
                    steps={steps}
                    currentStep={currentStep}
                    onStepClick={(index) => setCurrentStep(index)}
                  />
                </div>
              </aside>
              <section className="space-y-10">
                <div className="lg:hidden glass-panel rounded-3xl px-6 py-5 shadow-xl">
                  <div className="flex items-center justify-between text-sm font-semibold text-text-primary">
                    <span className="bg-ios-blue/10 text-ios-blue px-3 py-1 rounded-full">
                      Qadam {currentStep + 1} / {steps.length}
                    </span>
                    <span className="text-text-muted">{steps[currentStep]}</span>
                  </div>
                  <div className="mt-5 h-1.5 rounded-full bg-black/5 overflow-hidden">
                    <div
                      className="h-full bg-ios-blue transition-all duration-500 ease-out"
                      style={{
                        width: `${((currentStep + 1) / steps.length) * 100}%`
                      }}
                    />
                  </div>
                </div>
                <div className="animate-fade-in">{renderStepContent()}</div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-30 glass-panel border-t border-white/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              {autosaveLabel}
            </p>
            <p className="text-xs text-text-muted">
              AI diagnostikaga yuborishdan oldin barcha maydonlar to'ldirilishi shart.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="glass-button rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wide"
            >
              Saqlash
            </button>
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="glass-button rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wide disabled:opacity-50"
            >
              Oldingi
            </button>
            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="glass-button glass-button-primary rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-wide"
              >
                Keyingi
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="glass-button glass-button-primary rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-wide"
              >
                AI diagnostikaga yuborish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
