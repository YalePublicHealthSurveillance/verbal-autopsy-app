import { useState, useEffect, useRef } from "react";

const CHILD_NAME_PLACEHOLDER = "the child";

// ─── Utility Components ────────────────────────────────────
function TextInput({ value, onChange, placeholder, wide }) {
  return (
    <input
      type="text"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || ""}
      style={{
        width: wide ? "100%" : "240px",
        padding: "10px 14px",
        border: "1.5px solid #d0c8be",
        borderRadius: "6px",
        fontSize: "14px",
        fontFamily: "'Source Serif 4', Georgia, serif",
        background: "#faf8f5",
        color: "#2c2420",
        outline: "none",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#8b6f47")}
      onBlur={(e) => (e.target.style.borderColor = "#d0c8be")}
    />
  );
}

function NumberInput({ value, onChange, placeholder, min, max, width }) {
  return (
    <input
      type="number"
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
      placeholder={placeholder || ""}
      min={min}
      max={max}
      style={{
        width: width || "100px",
        padding: "10px 14px",
        border: "1.5px solid #d0c8be",
        borderRadius: "6px",
        fontSize: "14px",
        fontFamily: "'Source Serif 4', Georgia, serif",
        background: "#faf8f5",
        color: "#2c2420",
        outline: "none",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#8b6f47")}
      onBlur={(e) => (e.target.style.borderColor = "#d0c8be")}
    />
  );
}

function DateInput({ value, onChange }) {
  return (
    <input
      type="date"
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px 14px",
        border: "1.5px solid #d0c8be",
        borderRadius: "6px",
        fontSize: "14px",
        fontFamily: "'Source Serif 4', Georgia, serif",
        background: "#faf8f5",
        color: "#2c2420",
        outline: "none",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#8b6f47")}
      onBlur={(e) => (e.target.style.borderColor = "#d0c8be")}
    />
  );
}

function RadioGroup({ options, value, onChange, name }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px" }}>
      {options.map((opt) => (
        <label
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            padding: "8px 12px",
            borderRadius: "6px",
            background: value === opt.value ? "#f0e8db" : "transparent",
            border: value === opt.value ? "1.5px solid #8b6f47" : "1.5px solid transparent",
            transition: "all 0.2s",
            fontSize: "14px",
          }}
        >
          <span
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              border: value === opt.value ? "2px solid #8b6f47" : "2px solid #c0b8ad",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.2s",
            }}
          >
            {value === opt.value && (
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b6f47" }} />
            )}
          </span>
          {opt.label}
        </label>
      ))}
    </div>
  );
}

function CheckboxGroup({ options, values, onChange }) {
  const toggle = (val) => {
    const newValues = values.includes(val) ? values.filter((v) => v !== val) : [...values, val];
    onChange(newValues);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px" }}>
      {options.map((opt) => (
        <label
          key={opt.value}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            padding: "8px 12px",
            borderRadius: "6px",
            background: values.includes(opt.value) ? "#f0e8db" : "transparent",
            border: values.includes(opt.value) ? "1.5px solid #8b6f47" : "1.5px solid transparent",
            transition: "all 0.2s",
            fontSize: "14px",
          }}
        >
          <span
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "3px",
              border: values.includes(opt.value) ? "2px solid #8b6f47" : "2px solid #c0b8ad",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: values.includes(opt.value) ? "#8b6f47" : "transparent",
              transition: "all 0.2s",
            }}
          >
            {values.includes(opt.value) && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </span>
          {opt.label}
        </label>
      ))}
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows }) {
  return (
    <textarea
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || ""}
      rows={rows || 6}
      style={{
        width: "100%",
        padding: "12px 14px",
        border: "1.5px solid #d0c8be",
        borderRadius: "6px",
        fontSize: "14px",
        fontFamily: "'Source Serif 4', Georgia, serif",
        background: "#faf8f5",
        color: "#2c2420",
        outline: "none",
        resize: "vertical",
        lineHeight: 1.6,
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#8b6f47")}
      onBlur={(e) => (e.target.style.borderColor = "#d0c8be")}
    />
  );
}

function Question({ number, text, children, note, instruction }) {
  return (
    <div style={{ marginBottom: "28px", animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
        <span style={{ fontWeight: 700, color: "#8b6f47", fontSize: "14px", flexShrink: 0, fontFamily: "'JetBrains Mono', monospace" }}>
          {number}
        </span>
        <span style={{ fontSize: "15px", lineHeight: 1.5, color: "#2c2420" }}>{text}</span>
      </div>
      {instruction && (
        <div style={{ marginLeft: "36px", marginBottom: "10px", padding: "8px 12px", background: "#f5f0e8", borderLeft: "3px solid #c9b896", borderRadius: "0 4px 4px 0", fontSize: "13px", color: "#6b5d4f", fontStyle: "italic", lineHeight: 1.5 }}>
          {instruction}
        </div>
      )}
      <div style={{ marginLeft: "36px" }}>{children}</div>
      {note && (
        <div style={{ marginLeft: "36px", marginTop: "8px", fontSize: "12px", color: "#8b7d6b", fontStyle: "italic", lineHeight: 1.5 }}>
          Note: {note}
        </div>
      )}
    </div>
  );
}

function SectionHeader({ number, title, subtitle }) {
  return (
    <div style={{ marginBottom: "28px", paddingBottom: "16px", borderBottom: "2px solid #d4c9b8" }}>
      <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: "#8b6f47", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace" }}>
        Section {number}
      </div>
      <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#2c2420", margin: 0, fontFamily: "'Source Serif 4', Georgia, serif" }}>
        {title}
      </h2>
      {subtitle && <p style={{ marginTop: "6px", fontSize: "14px", color: "#6b5d4f", lineHeight: 1.5 }}>{subtitle}</p>}
    </div>
  );
}

function SkipNotice({ text }) {
  return (
    <div style={{ padding: "10px 14px", background: "#ede7db", borderRadius: "6px", fontSize: "13px", color: "#6b5d4f", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
      <span style={{ fontSize: "16px" }}>→</span> {text}
    </div>
  );
}

// ─── YesNoDk helper options ────────────────────────────────
const YES_NO_DK = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "dk", label: "Don't know" },
];
const YES_NO = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

// ─── Main App ──────────────────────────────────────────────
export default function VerbalAutopsyApp() {
  const [data, setData] = useState({});
  const [currentSection, setCurrentSection] = useState(1);
  const topRef = useRef(null);

  const set = (key, val) => setData((prev) => ({ ...prev, [key]: val }));
  const get = (key) => data[key];

  const childName = get("childName") || CHILD_NAME_PLACEHOLDER;

  // Compute age at death
  const dob = get("dob");
  const dod = get("dod");
  let ageAtDeathDays = null;
  if (dob && dod) {
    const d1 = new Date(dob);
    const d2 = new Date(dod);
    ageAtDeathDays = Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
  }

  // Skip logic: determine which sections to show
  const diedFromInjury = get("q6_1") === "yes";
  const diedWithin24hInjury = get("q6_1_2") === "within24h";
  const isNeonatal = ageAtDeathDays !== null ? ageAtDeathDays < 28 : get("q7_3") === "less28";
  const isPostNeonatal = ageAtDeathDays !== null ? ageAtDeathDays >= 28 : get("q7_3") === "28ormore";

  const determineSectionFlow = () => {
    const sections = [1, 2, 3, 4, 5, 6, 7];
    if (diedFromInjury && diedWithin24hInjury) {
      sections.push(10);
    } else if (isNeonatal) {
      sections.push(8, 10);
    } else if (isPostNeonatal) {
      sections.push(9, 10);
    } else {
      // Default: show both 8 and 9 if we can't determine yet
      sections.push(8, 9, 10);
    }
    return sections;
  };

  const sectionFlow = determineSectionFlow();

  const goToSection = (sec) => {
    setCurrentSection(sec);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const nextSection = () => {
    const idx = sectionFlow.indexOf(currentSection);
    if (idx < sectionFlow.length - 1) {
      goToSection(sectionFlow[idx + 1]);
    }
  };

  const prevSection = () => {
    const idx = sectionFlow.indexOf(currentSection);
    if (idx > 0) {
      goToSection(sectionFlow[idx - 1]);
    }
  };

  const progress = ((sectionFlow.indexOf(currentSection) + 1) / sectionFlow.length) * 100;

  // ── Section renderers ──────────────────────────────────
  const renderSection1 = () => (
    <>
      <SectionHeader number="1" title="Background Information on Child & Household" subtitle="To be filled in before interview" />
      <Question number="1.1" text="Address of household">
        <TextArea value={get("address")} onChange={(v) => set("address", v)} placeholder="Full address..." rows={3} />
      </Question>
      <Question number="1.2" text="Name of child">
        <TextInput value={get("childName")} onChange={(v) => set("childName", v)} placeholder="Child's name" />
      </Question>
      <Question number="1.3" text="Identification number of child/household">
        <TextInput value={get("idNumber")} onChange={(v) => set("idNumber", v)} placeholder="ID number" />
      </Question>
      <Question number="1.4" text="Sex of child">
        <RadioGroup name="sex" options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }]} value={get("sex")} onChange={(v) => set("sex", v)} />
      </Question>
    </>
  );

  const renderSection2 = () => (
    <>
      <SectionHeader number="2" title="Background Information About the Interview" />
      <Question number="2.1" text="Language of interview">
        <TextInput value={get("language")} onChange={(v) => set("language", v)} placeholder="Language" />
      </Question>
      <Question number="2.2" text="Interviewer identification number">
        <TextInput value={get("interviewerId")} onChange={(v) => set("interviewerId", v)} placeholder="Interviewer ID" />
      </Question>
      <Question number="" text="Date of interview">
        <DateInput value={get("interviewDate")} onChange={(v) => set("interviewDate", v)} />
      </Question>
    </>
  );

  const renderSection3 = () => (
    <>
      <SectionHeader number="3" title="Information About Caretaker / Respondent" />
      <Question number="3.1" text="What is the name of the main respondent?">
        <TextInput value={get("respondentName")} onChange={(v) => set("respondentName", v)} placeholder="Respondent's name" wide />
      </Question>
      <Question number="3.2" text="What is the relationship of the main respondent to the deceased child?">
        <RadioGroup name="relationship" options={[
          { value: "mother", label: "Mother" }, { value: "father", label: "Father" },
          { value: "grandmother", label: "Grandmother" }, { value: "grandfather", label: "Grandfather" },
          { value: "aunt", label: "Aunt" }, { value: "uncle", label: "Uncle" },
          { value: "other_male", label: "Other male" }, { value: "other_female", label: "Other female" },
        ]} value={get("relationship")} onChange={(v) => set("relationship", v)} />
        {(get("relationship") === "other_male" || get("relationship") === "other_female") && (
          <div style={{ marginTop: "8px" }}>
            <TextInput value={get("relationshipSpecify")} onChange={(v) => set("relationshipSpecify", v)} placeholder="Specify relationship" />
          </div>
        )}
      </Question>
      <Question number="3.3" text="What is the age of the main respondent (in years)?">
        <NumberInput value={get("respondentAge")} onChange={(v) => set("respondentAge", v)} placeholder="Age" min={0} max={120} />
      </Question>
      <Question number="3.4" text="How many years of school did the main respondent complete?">
        <NumberInput value={get("respondentSchoolYears")} onChange={(v) => set("respondentSchoolYears", v)} placeholder="Years" min={0} max={30} />
      </Question>
      <Question number="3.5" text="Were other people present at the interview?">
        <RadioGroup name="othersPresent" options={YES_NO} value={get("othersPresent")} onChange={(v) => set("othersPresent", v)} />
      </Question>
      {get("othersPresent") === "yes" && (
        <>
          <Question number="3.5.1" text="Of those present at the interview, which were present at the illness that led to death/hospitalization?" instruction="Tick all that apply for each column.">
            <CheckboxGroup options={[
              { value: "mother", label: "Mother" }, { value: "father", label: "Father" },
              { value: "grandmother", label: "Grandmother" }, { value: "grandfather", label: "Grandfather" },
              { value: "aunt", label: "Aunt" }, { value: "uncle", label: "Uncle" },
              { value: "other_male", label: "Other male" }, { value: "other_female", label: "Other female" },
            ]} values={get("presentAtIllness") || []} onChange={(v) => set("presentAtIllness", v)} />
          </Question>
          <Question number="3.5.2" text="Total number present at interview (excluding interviewer)">
            <NumberInput value={get("totalPresent")} onChange={(v) => set("totalPresent", v)} placeholder="Number" min={0} />
          </Question>
        </>
      )}
      {get("othersPresent") === "no" && (
        <SkipNotice text="Skipped to 3.5.3 (Mother not present questions)" />
      )}
      <Question number="3.5.3" text="If mother is not present at the interview, is the mother still alive?">
        <RadioGroup name="motherAlive" options={YES_NO} value={get("motherAlive")} onChange={(v) => set("motherAlive", v)} />
      </Question>
    </>
  );

  const renderSection4 = () => (
    <>
      <SectionHeader number="4" title="Information About the Child" />
      <Question number="4.1" text="Date of birth of child">
        <DateInput value={get("dob")} onChange={(v) => set("dob", v)} />
      </Question>
      <Question number="4.2" text={`What was the date of ${childName}'s death?`}>
        <DateInput value={get("dod")} onChange={(v) => set("dod", v)} />
      </Question>
      {ageAtDeathDays !== null && (
        <div style={{ padding: "10px 14px", background: "#e8f0e8", borderRadius: "6px", fontSize: "13px", color: "#3d5a3d", marginBottom: "20px", marginLeft: "36px" }}>
          Calculated age at death: <strong>{ageAtDeathDays} days</strong> ({ageAtDeathDays < 28 ? "Neonatal — Section 8 applies" : "Post-neonatal — Section 9 applies"})
        </div>
      )}
      <Question number="4.3" text={`Where did ${childName} die?`}>
        <RadioGroup name="placeOfDeath" options={[
          { value: "hospital", label: "Hospital" },
          { value: "other_health", label: "Other health facility" },
          { value: "en_route", label: "On route to hospital or health facility" },
          { value: "home", label: "Home" },
          { value: "other", label: "Other" },
        ]} value={get("placeOfDeath")} onChange={(v) => set("placeOfDeath", v)} />
        {get("placeOfDeath") === "other" && (
          <div style={{ marginTop: "8px" }}>
            <TextInput value={get("placeOfDeathOther")} onChange={(v) => set("placeOfDeathOther", v)} placeholder="Specify location" />
          </div>
        )}
      </Question>
      {(get("placeOfDeath") === "hospital" || get("placeOfDeath") === "other_health") && (
        <Question number="4.3.3" text="Record facility name and address">
          <TextArea value={get("facilityInfo")} onChange={(v) => set("facilityInfo", v)} placeholder="Facility name and address..." rows={3} />
        </Question>
      )}
    </>
  );

  const renderSection5 = () => {
    const symptomsList = [
      "Diarrhoea", "Cough", "Fever", "Rash", "Injury", "Coma", "Fit", "Stiff neck",
      "Tetanus", "Measles", "Kwashiorkor", "Marasmus", "Difficult breathing", "Rapid breathing",
      "Complicated delivery", "Malformation", "Multiple birth", "Very small at birth",
      "Very thin", "Born early", "Pneumonia", "Accident", "Malaria", "Jaundice"
    ];
    return (
      <>
        <SectionHeader number="5" title="Open History Question" />
        <Question number="5.1" text={`Could you tell me about ${childName}'s illness that led to death?`} instruction="Allow the respondent to tell you about the illness in his or her own words. Do not prompt except for asking whether there was anything else after the respondent finishes.">
          <TextArea value={get("openHistory")} onChange={(v) => set("openHistory", v)} placeholder="Record the respondent's account of the illness..." rows={10} />
        </Question>
        <Question number="" text="Tick all items mentioned spontaneously in the open history:" instruction="Use this to guide you through the rest of the questionnaire.">
          <CheckboxGroup
            options={symptomsList.map((s, i) => ({ value: s.toLowerCase().replace(/ /g, "_"), label: `5.1.${i + 1} ${s}` }))}
            values={get("openHistorySymptoms") || []}
            onChange={(v) => set("openHistorySymptoms", v)}
          />
        </Question>
        <Question number="5.2" text="What was the length of time the child was ill before he/she died?">
          <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <NumberInput value={get("illnessDays")} onChange={(v) => set("illnessDays", v)} placeholder="Days" min={0} width="80px" />
              <span style={{ fontSize: "14px", color: "#6b5d4f" }}>days</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <NumberInput value={get("illnessMonths")} onChange={(v) => set("illnessMonths", v)} placeholder="Months" min={0} width="80px" />
              <span style={{ fontSize: "14px", color: "#6b5d4f" }}>months</span>
            </div>
          </div>
        </Question>
        <Question number="5.3" text="Was care sought outside the home while he/she had this illness?">
          <RadioGroup name="careSought" options={YES_NO_DK} value={get("careSought")} onChange={(v) => set("careSought", v)} />
        </Question>
        {get("careSought") === "yes" && (
          <Question number="5.3.1" text="Where or from whom did you seek care?" instruction="Record all responses. After respondent finishes, prompt: Did you seek care anywhere else?">
            <CheckboxGroup options={[
              { value: "traditional", label: "Traditional healer" },
              { value: "religious", label: "Religious leader" },
              { value: "gov_hospital", label: "Government hospital" },
              { value: "gov_clinic", label: "Governmental health centre or clinic" },
              { value: "community", label: "Community-based practitioner / trained birth attendant" },
              { value: "private", label: "Private physician" },
              { value: "pharmacy", label: "Pharmacy, drug seller, store, market" },
              { value: "other_provider", label: "Other provider" },
              { value: "relative", label: "Relative, friend (outside household)" },
            ]} values={get("careSources") || []} onChange={(v) => set("careSources", v)} />
          </Question>
        )}
        {(get("careSought") === "no" || get("careSought") === "dk") && get("careSought") && (
          <SkipNotice text="Skip to Section 6 (Accident)" />
        )}
      </>
    );
  };

  const renderSection6 = () => (
    <>
      <SectionHeader number="6" title="Accident" />
      <Question number="6.1" text={`Did ${childName} die from an injury, accident, poisoning, bite, burn or drowning?`}>
        <RadioGroup name="q6_1" options={YES_NO_DK} value={get("q6_1")} onChange={(v) => set("q6_1", v)} />
      </Question>
      {get("q6_1") === "yes" && (
        <>
          <Question number="6.1.1" text="What kind of injury or accident?" instruction="Allow respondent to answer spontaneously. If respondent has difficulty, read the list slowly.">
            <RadioGroup name="q6_1_1" options={[
              { value: "motor", label: "Motor vehicle accident" },
              { value: "fall", label: "Fall" },
              { value: "drowning", label: "Drowning" },
              { value: "poisoning", label: "Poisoning" },
              { value: "bite", label: "Bite or sting by venomous animals" },
              { value: "burn", label: "Burn" },
              { value: "violence", label: "Violence" },
              { value: "other", label: "Other injury" },
            ]} value={get("q6_1_1")} onChange={(v) => set("q6_1_1", v)} />
            {get("q6_1_1") === "other" && (
              <div style={{ marginTop: "8px" }}>
                <TextInput value={get("q6_1_1_other")} onChange={(v) => set("q6_1_1_other", v)} placeholder="Specify injury" />
              </div>
            )}
          </Question>
          <Question number="6.1.2" text={`How long did ${childName} survive after the injury?`}>
            <RadioGroup name="q6_1_2" options={[
              { value: "within24h", label: "Died within 24 hours" },
              { value: "1dayOrMore", label: "Died 1 day later or more" },
            ]} value={get("q6_1_2")} onChange={(v) => set("q6_1_2", v)} />
          </Question>
        </>
      )}
      {(get("q6_1") === "no" || get("q6_1") === "dk") && get("q6_1") && (
        <SkipNotice text="Skip to Section 7 (Age Determination)" />
      )}
    </>
  );

  const renderSection7 = () => (
    <>
      <SectionHeader number="7" title="Age Determination and Reconfirmation" />
      <Question number="7.1" text="Confirm dates from Section 4">
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "14px", color: "#6b5d4f" }}>
          <div>Date of birth: <strong>{get("dob") || "Not entered"}</strong></div>
          <div>Date of death: <strong>{get("dod") || "Not entered"}</strong></div>
        </div>
      </Question>
      <Question number="7.2" text={`Calculated age at death: ${ageAtDeathDays !== null ? `${ageAtDeathDays} days` : "Unable to calculate — please enter dates in Section 4"}`} instruction="Read out the calculated age to the respondent and confirm. If incorrect, re-check dates in Section 4.">
        {ageAtDeathDays !== null && (
          <RadioGroup name="ageConfirmed" options={[
            { value: "correct", label: "Respondent confirms this is correct" },
            { value: "incorrect", label: "Respondent indicates this is not correct" },
          ]} value={get("ageConfirmed")} onChange={(v) => set("ageConfirmed", v)} />
        )}
      </Question>
      {(get("ageConfirmed") === "incorrect" || ageAtDeathDays === null) && (
        <Question number="7.3" text={`How old was ${childName} at the time of death?`}>
          <RadioGroup name="q7_3" options={[
            { value: "28ormore", label: "28 days or more" },
            { value: "less28", label: "Less than 28 days" },
          ]} value={get("q7_3")} onChange={(v) => set("q7_3", v)} />
        </Question>
      )}
      <div style={{ marginTop: "20px", padding: "14px", background: "#f5f0e8", borderRadius: "8px", fontSize: "14px", lineHeight: 1.6, color: "#5a4d3e" }}>
        <strong>Routing:</strong>
        <div style={{ marginTop: "8px" }}>
          {diedFromInjury && diedWithin24hInjury && "→ Child died within 24 hours from injury — proceed to Section 10 (Treatment & Records)"}
          {isNeonatal && !(diedFromInjury && diedWithin24hInjury) && "→ Child was less than 28 days old — proceed to Section 8 (Neonatal Deaths)"}
          {isPostNeonatal && !(diedFromInjury && diedWithin24hInjury) && "→ Child was 28 days or older — proceed to Section 9 (Post-neonatal Deaths)"}
          {!diedFromInjury && !isNeonatal && !isPostNeonatal && "→ Please complete age determination to determine routing"}
        </div>
      </div>
    </>
  );

  // ── Neonatal section (8) ──────────────────────────────
  const renderSection8 = () => (
    <>
      <SectionHeader number="8" title="Neonatal Deaths" subtitle="For children less than 28 days old at time of death" />
      <Question number="8.1" text="Was the child a singleton or multiple birth?">
        <RadioGroup name="q8_1" options={[{ value: "singleton", label: "Singleton" }, { value: "multiple", label: "Multiple" }]} value={get("q8_1")} onChange={(v) => set("q8_1", v)} />
      </Question>
      <Question number="8.2" text="Did this child's pregnancy end early, on time, or late?">
        <RadioGroup name="q8_2" options={[
          { value: "early", label: "Early" }, { value: "ontime", label: "On time" },
          { value: "late", label: "Late" }, { value: "dk", label: "Don't know" },
        ]} value={get("q8_2")} onChange={(v) => set("q8_2", v)} />
      </Question>
      <Question number="8.3" text="Was the late part of the pregnancy, labour or delivery complicated?">
        <RadioGroup name="q8_3" options={YES_NO_DK} value={get("q8_3")} onChange={(v) => set("q8_3", v)} />
      </Question>
      {get("q8_3") === "yes" && (
        <Question number="8.3.1" text="What complications occurred?" instruction="Record all responses. Prompt: Was there anything else?">
          <CheckboxGroup options={[
            { value: "convulsions", label: "Mother had convulsions" },
            { value: "feet_first", label: "Child delivered feet first" },
            { value: "bleeding", label: "Excessive bleeding" },
            { value: "caesarean", label: "Emergency Caesarean section" },
            { value: "multiple", label: "Multiple delivery" },
            { value: "other", label: "Other" },
          ]} values={get("q8_3_1") || []} onChange={(v) => set("q8_3_1", v)} />
        </Question>
      )}
      <Question number="8.4" text="How many months long was the pregnancy?">
        <NumberInput value={get("q8_4")} onChange={(v) => set("q8_4", v)} placeholder="Months" min={1} max={12} />
      </Question>
      <Question number="8.5" text="Did the waters break before labour or during labour?">
        <RadioGroup name="q8_5" options={[
          { value: "before", label: "Before" }, { value: "during", label: "During" },
          { value: "never", label: "Waters never broke" }, { value: "dk", label: "Don't know" },
        ]} value={get("q8_5")} onChange={(v) => set("q8_5", v)} />
      </Question>
      {get("q8_5") === "before" && (
        <Question number="8.5.1" text="How much time before labour did the waters break?">
          <RadioGroup name="q8_5_1" options={[
            { value: "less1day", label: "Less than one day" }, { value: "1dayOrMore", label: "One day or more" },
          ]} value={get("q8_5_1")} onChange={(v) => set("q8_5_1", v)} />
        </Question>
      )}
      <Question number="8.6" text="How much time did the labour and delivery take?">
        <RadioGroup name="q8_6" options={[
          { value: "less12h", label: "Less than 12 hours" }, { value: "12hOrMore", label: "Twelve hours or more" },
        ]} value={get("q8_6")} onChange={(v) => set("q8_6", v)} />
      </Question>
      <Question number="8.7" text={`Were there any bruises or marks of injury on ${childName}'s body at birth?`}>
        <RadioGroup name="q8_7" options={YES_NO_DK} value={get("q8_7")} onChange={(v) => set("q8_7", v)} />
      </Question>
      <Question number="8.8" text="Did he/she have any malformations at birth?">
        <RadioGroup name="q8_8" options={YES_NO_DK} value={get("q8_8")} onChange={(v) => set("q8_8", v)} />
      </Question>
      {get("q8_8") === "yes" && (
        <Question number="8.8.1" text="Where were there malformations?" instruction="Prompt: Were there malformations anywhere else?">
          <CheckboxGroup options={[
            { value: "head", label: "Head" }, { value: "body", label: "Body" },
            { value: "arms", label: "Arms/hands" }, { value: "legs", label: "Legs/feet" },
          ]} values={get("q8_8_1") || []} onChange={(v) => set("q8_8_1", v)} />
        </Question>
      )}
      <Question number="8.9" text={`At the time of birth was ${childName}:`} instruction="Read out choices">
        <RadioGroup name="q8_9" options={[
          { value: "very_small", label: "Very small" }, { value: "smaller", label: "Smaller than usual" },
          { value: "average", label: "About average" }, { value: "larger", label: "Larger than usual" },
        ]} value={get("q8_9")} onChange={(v) => set("q8_9", v)} />
      </Question>
      <Question number="8.10" text={`Was ${childName} able to breathe after birth?`} note="This does not include gasps or very brief efforts to breathe">
        <RadioGroup name="q8_10" options={YES_NO_DK} value={get("q8_10")} onChange={(v) => set("q8_10", v)} />
      </Question>
      <Question number="8.11" text={`Was ${childName} able to suckle (or bottle feed) in a normal way after birth?`}>
        <RadioGroup name="q8_11" options={YES_NO_DK} value={get("q8_11")} onChange={(v) => set("q8_11", v)} />
      </Question>
      <Question number="8.12" text={`Did ${childName} stop being able to suckle in a normal way?`}>
        <RadioGroup name="q8_12" options={YES_NO_DK} value={get("q8_12")} onChange={(v) => set("q8_12", v)} />
      </Question>
      {get("q8_12") === "yes" && (
        <>
          <Question number="8.12.1" text={`How long before he/she died did ${childName} stop suckling?`}>
            <RadioGroup name="q8_12_1" options={[
              { value: "less1day", label: "Less than one day" },
              { value: "1dayOrMore", label: "One day or more" },
              { value: "dk", label: "Don't know" },
            ]} value={get("q8_12_1")} onChange={(v) => set("q8_12_1", v)} />
          </Question>
          <Question number="8.12.2" text={`How long after birth did ${childName} stop suckling?`}>
            <RadioGroup name="q8_12_2" options={[
              { value: "less1day", label: "Less than one day" },
              { value: "1to2days", label: "One to two days" },
              { value: "3to7days", label: "Three to seven days" },
              { value: "8to14days", label: "Eight to 14 days" },
              { value: "15to30days", label: "Fifteen to 30 days" },
              { value: "dk", label: "Don't know" },
            ]} value={get("q8_12_2")} onChange={(v) => set("q8_12_2", v)} />
          </Question>
        </>
      )}
      <Question number="8.13" text={`Was ${childName} able to cry after birth?`}>
        <RadioGroup name="q8_13" options={YES_NO_DK} value={get("q8_13")} onChange={(v) => set("q8_13", v)} />
      </Question>
      <Question number="8.14" text={`Did ${childName} stop being able to cry?`}>
        <RadioGroup name="q8_14" options={YES_NO_DK} value={get("q8_14")} onChange={(v) => set("q8_14", v)} />
      </Question>
      {get("q8_14") === "yes" && (
        <Question number="8.14.1" text={`How long before he/she died did ${childName} stop crying?`}>
          <RadioGroup name="q8_14_1" options={[
            { value: "less1day", label: "Less than one day" },
            { value: "1dayOrMore", label: "One day or more" },
          ]} value={get("q8_14_1")} onChange={(v) => set("q8_14_1", v)} />
        </Question>
      )}
      <Question number="8.15" text={`During the illness that led to death, did ${childName} have spasms or convulsions?`}>
        <RadioGroup name="q8_15" options={YES_NO_DK} value={get("q8_15")} onChange={(v) => set("q8_15", v)} />
      </Question>
      <Question number="8.16" text="During the illness that led to death, did he/she become unresponsive/unconscious?">
        <RadioGroup name="q8_16" options={YES_NO_DK} value={get("q8_16")} onChange={(v) => set("q8_16", v)} />
      </Question>
      <Question number="8.17" text="Did he/she have a bulging fontanelle?">
        <RadioGroup name="q8_17" options={YES_NO_DK} value={get("q8_17")} onChange={(v) => set("q8_17", v)} />
      </Question>
      <Question number="8.18" text="Did he/she have tetanus?">
        <RadioGroup name="q8_18" options={YES_NO_DK} value={get("q8_18")} onChange={(v) => set("q8_18", v)} />
      </Question>
      <Question number="8.19" text="Did he/she have yellow eyes?">
        <RadioGroup name="q8_19" options={YES_NO_DK} value={get("q8_19")} onChange={(v) => set("q8_19", v)} />
      </Question>
      <Question number="8.20" text="Did he/she have redness or drainage from the umbilical cord stump?">
        <RadioGroup name="q8_20" options={YES_NO_DK} value={get("q8_20")} onChange={(v) => set("q8_20", v)} />
      </Question>
      <Question number="8.21" text="Did he/she have areas of skin that were red and hot?">
        <RadioGroup name="q8_21" options={YES_NO_DK} value={get("q8_21")} onChange={(v) => set("q8_21", v)} />
      </Question>
      <Question number="8.22" text="Did he/she have a skin rash with bumps containing pus?">
        <RadioGroup name="q8_22" options={YES_NO_DK} value={get("q8_22")} onChange={(v) => set("q8_22", v)} />
      </Question>
      <Question number="8.23" text="Did he/she have a fever?">
        <RadioGroup name="q8_23" options={YES_NO_DK} value={get("q8_23")} onChange={(v) => set("q8_23", v)} />
      </Question>
      {get("q8_23") === "yes" && (
        <Question number="8.23.1" text="How many days did the fever last?">
          <NumberInput value={get("q8_23_1")} onChange={(v) => set("q8_23_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="8.24" text="Did he/she have frequent loose or liquid stools?">
        <RadioGroup name="q8_24" options={YES_NO_DK} value={get("q8_24")} onChange={(v) => set("q8_24", v)} />
      </Question>
      <Question number="8.25" text="Did he/she have diarrhoea?">
        <RadioGroup name="q8_25" options={YES_NO_DK} value={get("q8_25")} onChange={(v) => set("q8_25", v)} />
      </Question>
      {(get("q8_24") === "yes" || get("q8_25") === "yes") && (
        <>
          <Question number="8.25.1" text="For how many days did he/she have loose or liquid stools?">
            <NumberInput value={get("q8_25_1")} onChange={(v) => set("q8_25_1", v)} placeholder="Days" min={0} />
          </Question>
          <Question number="8.25.2" text="Do you feel that this represented more loose or liquid stools than usual?">
            <RadioGroup name="q8_25_2" options={YES_NO_DK} value={get("q8_25_2")} onChange={(v) => set("q8_25_2", v)} />
          </Question>
          <Question number="8.25.3" text="Was there visible blood in the stools?">
            <RadioGroup name="q8_25_3" options={YES_NO_DK} value={get("q8_25_3")} onChange={(v) => set("q8_25_3", v)} />
          </Question>
          <Question number="8.25.4" text="During the time with loose stools, did the child drink home-made fluids or ORS?">
            <RadioGroup name="q8_25_4" options={YES_NO_DK} value={get("q8_25_4")} onChange={(v) => set("q8_25_4", v)} />
          </Question>
        </>
      )}
      <Question number="8.26" text={`Did ${childName} have a cough?`}>
        <RadioGroup name="q8_26" options={YES_NO_DK} value={get("q8_26")} onChange={(v) => set("q8_26", v)} />
      </Question>
      {get("q8_26") === "yes" && (
        <Question number="8.26.1" text="For how many days did the cough last?">
          <NumberInput value={get("q8_26_1")} onChange={(v) => set("q8_26_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="8.27" text={`Did ${childName} have difficult breathing?`}>
        <RadioGroup name="q8_27" options={YES_NO_DK} value={get("q8_27")} onChange={(v) => set("q8_27", v)} />
      </Question>
      {get("q8_27") === "yes" && (
        <Question number="8.27.1" text="For how many days did the difficult breathing last?">
          <NumberInput value={get("q8_27_1")} onChange={(v) => set("q8_27_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="8.28" text="Did the child have fast breathing?">
        <RadioGroup name="q8_28" options={YES_NO_DK} value={get("q8_28")} onChange={(v) => set("q8_28", v)} />
      </Question>
      {get("q8_28") === "yes" && (
        <Question number="8.28.1" text="For how many days did the fast breathing last?">
          <NumberInput value={get("q8_28_1")} onChange={(v) => set("q8_28_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="8.29" text={`Did ${childName} ever stop breathing for a long time, and start again?`}>
        <RadioGroup name="q8_29" options={YES_NO_DK} value={get("q8_29")} onChange={(v) => set("q8_29", v)} />
      </Question>
      <Question number="8.30" text="Did he/she have indrawing of the chest?">
        <RadioGroup name="q8_30" options={YES_NO_DK} value={get("q8_30")} onChange={(v) => set("q8_30", v)} />
      </Question>
      <Question number="8.31" text="Did he/she have noisy breathing?" instruction="Demonstrate each sound">
        <div style={{ paddingLeft: "8px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div><strong style={{ fontSize: "13px" }}>8.31.1 Stridor</strong><RadioGroup name="q8_31_1" options={YES_NO_DK} value={get("q8_31_1")} onChange={(v) => set("q8_31_1", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>8.31.2 Grunting</strong><RadioGroup name="q8_31_2" options={YES_NO_DK} value={get("q8_31_2")} onChange={(v) => set("q8_31_2", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>8.31.3 Wheezing</strong><RadioGroup name="q8_31_3" options={YES_NO_DK} value={get("q8_31_3")} onChange={(v) => set("q8_31_3", v)} /></div>
        </div>
      </Question>
      <Question number="8.32" text="Did his/her nostrils flare with breathing?">
        <RadioGroup name="q8_32" options={YES_NO_DK} value={get("q8_32")} onChange={(v) => set("q8_32", v)} />
      </Question>
      <Question number="8.33" text={`Did ${childName} have pneumonia?`}>
        <RadioGroup name="q8_33" options={YES_NO_DK} value={get("q8_33")} onChange={(v) => set("q8_33", v)} />
      </Question>
    </>
  );

  // ── Post-neonatal section (9) ──────────────────────────
  const renderSection9 = () => (
    <>
      <SectionHeader number="9" title="Post-neonatal Deaths" subtitle="For children 28 days or older at time of death" />
      <Question number="9.1" text="During the illness that led to death, did he/she have a fever?">
        <RadioGroup name="q9_1" options={YES_NO_DK} value={get("q9_1")} onChange={(v) => set("q9_1", v)} />
      </Question>
      {get("q9_1") === "yes" && (
        <Question number="9.1.1" text="How many days did the fever last?">
          <NumberInput value={get("q9_1_1")} onChange={(v) => set("q9_1_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="9.2" text={`Did ${childName} have frequent loose or liquid stools?`}>
        <RadioGroup name="q9_2" options={YES_NO_DK} value={get("q9_2")} onChange={(v) => set("q9_2", v)} />
      </Question>
      <Question number="9.3" text="Did he/she have diarrhoea?">
        <RadioGroup name="q9_3" options={YES_NO_DK} value={get("q9_3")} onChange={(v) => set("q9_3", v)} />
      </Question>
      {(get("q9_2") === "yes" || get("q9_3") === "yes") && (
        <>
          <Question number="9.3.1" text="For how many days did he/she have loose or liquid stools?">
            <NumberInput value={get("q9_3_1")} onChange={(v) => set("q9_3_1", v)} placeholder="Days" min={0} />
          </Question>
          <Question number="9.3.2" text="Was there visible blood in the stools?">
            <RadioGroup name="q9_3_2" options={YES_NO_DK} value={get("q9_3_2")} onChange={(v) => set("q9_3_2", v)} />
          </Question>
          <Question number="9.3.3" text="During the time with loose stools, did the child drink home-made fluids or ORS?">
            <RadioGroup name="q9_3_3" options={YES_NO_DK} value={get("q9_3_3")} onChange={(v) => set("q9_3_3", v)} />
          </Question>
        </>
      )}
      <Question number="9.4" text="Did the child have a cough?">
        <RadioGroup name="q9_4" options={YES_NO_DK} value={get("q9_4")} onChange={(v) => set("q9_4", v)} />
      </Question>
      {get("q9_4") === "yes" && (
        <>
          <Question number="9.4.1" text="For how many days did the cough last?">
            <NumberInput value={get("q9_4_1")} onChange={(v) => set("q9_4_1", v)} placeholder="Days" min={0} />
          </Question>
          <Question number="9.4.2" text="Was the cough very severe?">
            <RadioGroup name="q9_4_2" options={YES_NO_DK} value={get("q9_4_2")} onChange={(v) => set("q9_4_2", v)} />
          </Question>
        </>
      )}
      <Question number="9.5" text={`Did ${childName} have difficult breathing?`}>
        <RadioGroup name="q9_5" options={YES_NO_DK} value={get("q9_5")} onChange={(v) => set("q9_5", v)} />
      </Question>
      {get("q9_5") === "yes" && (
        <Question number="9.5.1" text="For how many days did the difficult breathing last?">
          <NumberInput value={get("q9_5_1")} onChange={(v) => set("q9_5_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="9.6" text={`Did ${childName} have fast breathing?`}>
        <RadioGroup name="q9_6" options={YES_NO_DK} value={get("q9_6")} onChange={(v) => set("q9_6", v)} />
      </Question>
      {get("q9_6") === "yes" && (
        <Question number="9.6.1" text="For how many days did the fast breathing last?">
          <NumberInput value={get("q9_6_1")} onChange={(v) => set("q9_6_1", v)} placeholder="Days" min={0} />
        </Question>
      )}
      <Question number="9.7" text="Did he/she have indrawing of the chest?">
        <RadioGroup name="q9_7" options={YES_NO_DK} value={get("q9_7")} onChange={(v) => set("q9_7", v)} />
      </Question>
      <Question number="9.8" text="Did he/she have noisy breathing?" instruction="Demonstrate each sound">
        <div style={{ paddingLeft: "8px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div><strong style={{ fontSize: "13px" }}>9.8.1 Stridor</strong><RadioGroup name="q9_8_1" options={YES_NO_DK} value={get("q9_8_1")} onChange={(v) => set("q9_8_1", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>9.8.2 Grunting</strong><RadioGroup name="q9_8_2" options={YES_NO_DK} value={get("q9_8_2")} onChange={(v) => set("q9_8_2", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>9.8.3 Wheezing</strong><RadioGroup name="q9_8_3" options={YES_NO_DK} value={get("q9_8_3")} onChange={(v) => set("q9_8_3", v)} /></div>
        </div>
      </Question>
      <Question number="9.9" text="Did his/her nostrils flare with breathing?">
        <RadioGroup name="q9_9" options={YES_NO_DK} value={get("q9_9")} onChange={(v) => set("q9_9", v)} />
      </Question>
      <Question number="9.10" text={`Did ${childName} have pneumonia?`}>
        <RadioGroup name="q9_10" options={YES_NO_DK} value={get("q9_10")} onChange={(v) => set("q9_10", v)} />
      </Question>
      <Question number="9.11" text={`Did ${childName} experience any generalized convulsions/fits?`}>
        <RadioGroup name="q9_11" options={YES_NO_DK} value={get("q9_11")} onChange={(v) => set("q9_11", v)} />
      </Question>
      <Question number="9.12" text={`Was ${childName} unconscious during the illness that led to death?`}>
        <RadioGroup name="q9_12" options={YES_NO_DK} value={get("q9_12")} onChange={(v) => set("q9_12", v)} />
      </Question>
      <Question number="9.13" text={`Did ${childName} stop being able to grasp?`}>
        <RadioGroup name="q9_13" options={YES_NO_DK} value={get("q9_13")} onChange={(v) => set("q9_13", v)} />
      </Question>
      {get("q9_13") === "yes" && (
        <Question number="9.13.1" text="How long before death did the child stop being able to grasp?">
          <RadioGroup name="q9_13_1" options={[
            { value: "less12h", label: "Less than 12 hours" }, { value: "12hOrMore", label: "12 hours or more" },
          ]} value={get("q9_13_1")} onChange={(v) => set("q9_13_1", v)} />
        </Question>
      )}
      <Question number="9.14" text={`Did ${childName} stop being able to respond to a voice?`}>
        <RadioGroup name="q9_14" options={YES_NO_DK} value={get("q9_14")} onChange={(v) => set("q9_14", v)} />
      </Question>
      {get("q9_14") === "yes" && (
        <Question number="9.14.1" text="How long before death did the child stop responding to a voice?">
          <RadioGroup name="q9_14_1" options={[
            { value: "less12h", label: "Less than 12 hours" }, { value: "12hOrMore", label: "12 hours or more" },
          ]} value={get("q9_14_1")} onChange={(v) => set("q9_14_1", v)} />
        </Question>
      )}
      <Question number="9.15" text="Did the child stop being able to follow movements with their eyes?">
        <RadioGroup name="q9_15" options={YES_NO_DK} value={get("q9_15")} onChange={(v) => set("q9_15", v)} />
      </Question>
      {get("q9_15") === "yes" && (
        <Question number="9.15.1" text="How long before death did the child stop following movements with their eyes?">
          <RadioGroup name="q9_15_1" options={[
            { value: "less12h", label: "Less than 12 hours" }, { value: "12hOrMore", label: "12 hours or more" },
          ]} value={get("q9_15_1")} onChange={(v) => set("q9_15_1", v)} />
        </Question>
      )}
      <Question number="9.16" text={`Did ${childName} have a stiff neck?`} instruction="Demonstrate">
        <RadioGroup name="q9_16" options={YES_NO_DK} value={get("q9_16")} onChange={(v) => set("q9_16", v)} />
      </Question>
      <Question number="9.17" text={`Did ${childName} have a bulging fontanelle?`}>
        <RadioGroup name="q9_17" options={YES_NO_DK} value={get("q9_17")} onChange={(v) => set("q9_17", v)} />
      </Question>
      <Question number="9.18" text={`During the month before death, did ${childName} have a skin rash?`}>
        <RadioGroup name="q9_18" options={YES_NO_DK} value={get("q9_18")} onChange={(v) => set("q9_18", v)} />
      </Question>
      {get("q9_18") === "yes" && (
        <>
          <Question number="9.18.1" text={`Was the rash all over ${childName}'s body?`}>
            <RadioGroup name="q9_18_1" options={YES_NO_DK} value={get("q9_18_1")} onChange={(v) => set("q9_18_1", v)} />
          </Question>
          <Question number="9.18.2" text={`Was the rash also on ${childName}'s face?`}>
            <RadioGroup name="q9_18_2" options={YES_NO_DK} value={get("q9_18_2")} onChange={(v) => set("q9_18_2", v)} />
          </Question>
          <Question number="9.18.3" text="How many days did the rash last?">
            <NumberInput value={get("q9_18_3")} onChange={(v) => set("q9_18_3", v)} placeholder="Days" min={0} />
          </Question>
          <Question number="9.18.4" text="Did the rash have blisters containing clear fluid?">
            <RadioGroup name="q9_18_4" options={YES_NO_DK} value={get("q9_18_4")} onChange={(v) => set("q9_18_4", v)} />
          </Question>
          <Question number="9.18.5" text="Did the skin crack/split or peel after the rash started?">
            <RadioGroup name="q9_18_5" options={YES_NO_DK} value={get("q9_18_5")} onChange={(v) => set("q9_18_5", v)} />
          </Question>
          <Question number="9.18.6" text="Was this illness measles?">
            <RadioGroup name="q9_18_6" options={YES_NO_DK} value={get("q9_18_6")} onChange={(v) => set("q9_18_6", v)} />
          </Question>
        </>
      )}
      <Question number="9.19" text={`Did ${childName} become very thin?`}>
        <RadioGroup name="q9_19" options={YES_NO_DK} value={get("q9_19")} onChange={(v) => set("q9_19", v)} />
      </Question>
      <Question number="9.20" text={`Did ${childName} have swollen legs or feet?`}>
        <RadioGroup name="q9_20" options={YES_NO_DK} value={get("q9_20")} onChange={(v) => set("q9_20", v)} />
      </Question>
      {get("q9_20") === "yes" && (
        <Question number="9.20.1" text="How long did the swelling last? (weeks)">
          <NumberInput value={get("q9_20_1")} onChange={(v) => set("q9_20_1", v)} placeholder="Weeks" min={0} />
        </Question>
      )}
      <Question number="9.21" text={`Did ${childName}'s skin flake off in patches?`}>
        <RadioGroup name="q9_21" options={YES_NO_DK} value={get("q9_21")} onChange={(v) => set("q9_21", v)} />
      </Question>
      <Question number="9.22" text={`Did ${childName}'s hair change colour to reddish/yellowish?`}>
        <RadioGroup name="q9_22" options={YES_NO_DK} value={get("q9_22")} onChange={(v) => set("q9_22", v)} />
      </Question>
      <Question number="9.23" text={`Did ${childName} have kwashiorkor during the month before death?`}>
        <RadioGroup name="q9_23" options={YES_NO_DK} value={get("q9_23")} onChange={(v) => set("q9_23", v)} />
      </Question>
      <Question number="9.24" text={`Did ${childName} have marasmus during the month before death?`}>
        <RadioGroup name="q9_24" options={YES_NO_DK} value={get("q9_24")} onChange={(v) => set("q9_24", v)} />
      </Question>
      <Question number="9.25" text={`Did ${childName} suffer from lack of blood or pallor?`}>
        <RadioGroup name="q9_25" options={YES_NO_DK} value={get("q9_25")} onChange={(v) => set("q9_25", v)} />
      </Question>
      <Question number="9.26" text={`Did ${childName} have pale palms?`} instruction="Show photo if possible">
        <RadioGroup name="q9_26" options={YES_NO_DK} value={get("q9_26")} onChange={(v) => set("q9_26", v)} />
      </Question>
      <Question number="9.27" text={`Did ${childName} have white nails?`} instruction="Show photo if possible">
        <RadioGroup name="q9_27" options={YES_NO_DK} value={get("q9_27")} onChange={(v) => set("q9_27", v)} />
      </Question>
      <Question number="9.28" text={`Did ${childName} have swellings in the armpits?`}>
        <RadioGroup name="q9_28" options={YES_NO_DK} value={get("q9_28")} onChange={(v) => set("q9_28", v)} />
      </Question>
      <Question number="9.29" text={`Did ${childName} have swellings in the groin?`}>
        <RadioGroup name="q9_29" options={YES_NO_DK} value={get("q9_29")} onChange={(v) => set("q9_29", v)} />
      </Question>
      <Question number="9.30" text={`Did ${childName} have a whitish rash inside the mouth or on the tongue?`}>
        <RadioGroup name="q9_30" options={YES_NO_DK} value={get("q9_30")} onChange={(v) => set("q9_30", v)} />
      </Question>
    </>
  );

  // ── Treatment & Records (Section 10) ──────────────────
  const renderSection10 = () => (
    <>
      <SectionHeader number="10" title="Treatment and Records" subtitle={`Questions about any drugs ${childName} may have received during the illness that led to death.`} />
      <Question number="10.1" text={`Did ${childName} receive any of the following?`}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div><strong style={{ fontSize: "13px" }}>10.1.1 Antibiotics</strong><RadioGroup name="q10_1_1" options={YES_NO_DK} value={get("q10_1_1")} onChange={(v) => set("q10_1_1", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>10.1.2 Chloroquine</strong><RadioGroup name="q10_1_2" options={YES_NO_DK} value={get("q10_1_2")} onChange={(v) => set("q10_1_2", v)} /></div>
          <div><strong style={{ fontSize: "13px" }}>10.1.3 Aspirin</strong><RadioGroup name="q10_1_3" options={YES_NO_DK} value={get("q10_1_3")} onChange={(v) => set("q10_1_3", v)} /></div>
        </div>
      </Question>
      <Question number="10.2" text={`Do you have any health records that belonged to ${childName}?`}>
        <RadioGroup name="q10_2" options={YES_NO_DK} value={get("q10_2")} onChange={(v) => set("q10_2", v)} />
      </Question>
      {get("q10_2") === "yes" && (
        <>
          <Question number="10.2.1" text="Can I see the health records?">
            <RadioGroup name="q10_2_1" options={YES_NO_DK} value={get("q10_2_1")} onChange={(v) => set("q10_2_1", v)} />
          </Question>
          {get("q10_2_1") === "yes" && (
            <>
              <Question number="10.3" text="Weights (most recent two)" instruction="Record dates and weights from health records">
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "13px", color: "#6b5d4f" }}>1.</span>
                    <DateInput value={get("q10_3_date1")} onChange={(v) => set("q10_3_date1", v)} />
                    <NumberInput value={get("q10_3_weight1")} onChange={(v) => set("q10_3_weight1", v)} placeholder="kg" min={0} width="80px" />
                    <span style={{ fontSize: "13px", color: "#6b5d4f" }}>kg</span>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "13px", color: "#6b5d4f" }}>2.</span>
                    <DateInput value={get("q10_3_date2")} onChange={(v) => set("q10_3_date2", v)} />
                    <NumberInput value={get("q10_3_weight2")} onChange={(v) => set("q10_3_weight2", v)} placeholder="kg" min={0} width="80px" />
                    <span style={{ fontSize: "13px", color: "#6b5d4f" }}>kg</span>
                  </div>
                </div>
              </Question>
              <Question number="10.4" text="Medical notes" instruction="Transcribe the last note from health records">
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#6b5d4f" }}>Date:</span>
                    <DateInput value={get("q10_4_date")} onChange={(v) => set("q10_4_date", v)} />
                  </div>
                  <TextArea value={get("q10_4_note")} onChange={(v) => set("q10_4_note", v)} placeholder="Transcribe the note..." rows={4} />
                </div>
              </Question>
            </>
          )}
        </>
      )}
      {(get("q10_2") !== "yes") && get("q10_2") && (
        <SkipNotice text="Skip to 10.5 (Death certificate)" />
      )}
      <Question number="10.5" text="Was a death certificate issued?">
        <RadioGroup name="q10_5" options={YES_NO_DK} value={get("q10_5")} onChange={(v) => set("q10_5", v)} />
      </Question>
      {get("q10_5") === "yes" && (
        <>
          <Question number="10.5.1" text="Able to see death certificate?">
            <RadioGroup name="q10_5_1" options={YES_NO} value={get("q10_5_1")} onChange={(v) => set("q10_5_1", v)} />
          </Question>
          {get("q10_5_1") === "yes" && (
            <>
              <Question number="10.6" text="Record the immediate cause of death from the certificate">
                <TextInput value={get("q10_6")} onChange={(v) => set("q10_6", v)} placeholder="Immediate cause of death" wide />
              </Question>
              <Question number="10.6.1" text="First underlying cause of death">
                <TextInput value={get("q10_6_1")} onChange={(v) => set("q10_6_1", v)} placeholder="First underlying cause" wide />
              </Question>
              <Question number="10.6.2" text="Second underlying cause of death">
                <TextInput value={get("q10_6_2")} onChange={(v) => set("q10_6_2", v)} placeholder="Second underlying cause" wide />
              </Question>
              <Question number="10.6.3" text="Third underlying cause of death">
                <TextInput value={get("q10_6_3")} onChange={(v) => set("q10_6_3", v)} placeholder="Third underlying cause" wide />
              </Question>
              <Question number="10.6.4" text="Contributing cause(s) of death">
                <TextInput value={get("q10_6_4")} onChange={(v) => set("q10_6_4", v)} placeholder="Contributing cause(s)" wide />
              </Question>
            </>
          )}
        </>
      )}
      <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #d4c9b8", fontSize: "14px", color: "#6b5d4f", fontStyle: "italic" }}>
        Now I would like to ask a few questions about the child's mother.
      </div>
      <Question number="10.7" text="Has the child's (biological) mother ever been tested for HIV?">
        <RadioGroup name="q10_7" options={YES_NO_DK} value={get("q10_7")} onChange={(v) => set("q10_7", v)} />
      </Question>
      {get("q10_7") === "yes" && (
        <Question number="10.7.1" text="Was the HIV test ever positive?">
          <RadioGroup name="q10_7_1" options={YES_NO_DK} value={get("q10_7_1")} onChange={(v) => set("q10_7_1", v)} />
        </Question>
      )}
      <Question number="10.8" text={`Has ${childName}'s (biological) mother ever been told she had AIDS by a health worker?`}>
        <RadioGroup name="q10_8" options={YES_NO_DK} value={get("q10_8")} onChange={(v) => set("q10_8", v)} />
      </Question>
      <div style={{ marginTop: "40px", padding: "24px", background: "#f0e8db", borderRadius: "10px", textAlign: "center" }}>
        <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: "#8b6f47", marginBottom: "8px", fontFamily: "'JetBrains Mono', monospace" }}>End of Interview</div>
        <p style={{ fontSize: "16px", color: "#2c2420", margin: 0, fontFamily: "'Source Serif 4', Georgia, serif" }}>Thank respondent(s) for their cooperation</p>
      </div>
    </>
  );

  const sectionRenderers = {
    1: renderSection1, 2: renderSection2, 3: renderSection3,
    4: renderSection4, 5: renderSection5, 6: renderSection6,
    7: renderSection7, 8: renderSection8, 9: renderSection9,
    10: renderSection10,
  };

  const sectionNames = {
    1: "Background – Child", 2: "Interview Info", 3: "Caretaker",
    4: "Child Info", 5: "Open History", 6: "Accident",
    7: "Age Determination", 8: "Neonatal", 9: "Post-neonatal",
    10: "Treatment & Records",
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `verbal_autopsy_${get("idNumber") || "export"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f3ed", fontFamily: "'Source Serif 4', Georgia, serif", color: "#2c2420" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=JetBrains+Mono:wght@400;500;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        input[type="number"]::-webkit-inner-spin-button { opacity: 1; }
      `}</style>

      {/* Header */}
      <div ref={topRef} style={{ background: "#2c2420", color: "#f0e8db", padding: "20px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", color: "#c9b896", marginBottom: "6px", fontFamily: "'JetBrains Mono', monospace" }}>
            WHO/CDS/CSR/ISR/99.4
          </div>
          <h1 style={{ fontSize: "20px", fontWeight: 700, margin: "0 0 4px 0", lineHeight: 1.3 }}>
            Standard Verbal Autopsy Questionnaire
          </h1>
          <div style={{ fontSize: "13px", color: "#a89b88" }}>
            Investigating Causes of Death in Infants and Children
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ background: "#e8e0d4", height: "4px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ height: "100%", background: "#8b6f47", width: `${progress}%`, transition: "width 0.4s ease" }} />
      </div>

      {/* Section nav */}
      <div style={{ background: "#ede7db", borderBottom: "1px solid #d4c9b8", padding: "10px 24px", overflowX: "auto", position: "sticky", top: "4px", zIndex: 99 }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", gap: "4px", flexWrap: "nowrap" }}>
          {sectionFlow.map((sec) => (
            <button
              key={sec}
              onClick={() => goToSection(sec)}
              style={{
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: currentSection === sec ? 700 : 400,
                fontFamily: "'JetBrains Mono', monospace",
                background: currentSection === sec ? "#2c2420" : "transparent",
                color: currentSection === sec ? "#f0e8db" : "#6b5d4f",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              §{sec}
            </button>
          ))}
          <button
            onClick={exportData}
            style={{
              marginLeft: "auto",
              padding: "6px 14px",
              fontSize: "12px",
              fontWeight: 500,
              fontFamily: "'JetBrains Mono', monospace",
              background: "#8b6f47",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Export JSON
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 24px 100px" }}>
        {sectionRenderers[currentSection]?.()}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #d4c9b8" }}>
          <button
            onClick={prevSection}
            disabled={sectionFlow.indexOf(currentSection) === 0}
            style={{
              padding: "12px 24px",
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Source Serif 4', Georgia, serif",
              background: sectionFlow.indexOf(currentSection) === 0 ? "#e8e0d4" : "#2c2420",
              color: sectionFlow.indexOf(currentSection) === 0 ? "#b0a898" : "#f0e8db",
              border: "none",
              borderRadius: "6px",
              cursor: sectionFlow.indexOf(currentSection) === 0 ? "default" : "pointer",
            }}
          >
            ← Previous
          </button>
          <button
            onClick={nextSection}
            disabled={sectionFlow.indexOf(currentSection) === sectionFlow.length - 1}
            style={{
              padding: "12px 24px",
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Source Serif 4', Georgia, serif",
              background: sectionFlow.indexOf(currentSection) === sectionFlow.length - 1 ? "#e8e0d4" : "#8b6f47",
              color: sectionFlow.indexOf(currentSection) === sectionFlow.length - 1 ? "#b0a898" : "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: sectionFlow.indexOf(currentSection) === sectionFlow.length - 1 ? "default" : "pointer",
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
