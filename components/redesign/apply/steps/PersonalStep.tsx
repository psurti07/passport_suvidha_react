"use client";

import { useEffect, useState } from "react";
import {
  ChoiceGroup,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/redesign/forms/Field";
import { FieldSection, StepFrame } from "@/components/redesign/apply/StepFrame";
import { APPLY_CONTENT } from "@/lib/redesign/config/applyContent";
import {
  ORGANISATION_REQUIRED_FOR,
  educationOptions,
  employmentOptions,
  genderOptions,
  stateOptions,
} from "@/lib/redesign/data/applyOptions";
import { applicationAdapter } from "@/lib/redesign/services/applicationService";
import {
  useSubmitLock,
  type ApplyWizard,
} from "@/lib/redesign/hooks/useApplyWizard";
import { useStepForm } from "@/lib/redesign/hooks/useStepForm";
import { pinLookupHint, usePinLookup } from "@/lib/redesign/hooks/usePinLookup";
import { personalSchema } from "@/lib/redesign/utils/applyValidation";
import type {
  PersonalDetails,
  PoliceStation,
} from "@/lib/redesign/types/application";
import type { PinLookup } from "@/lib/redesign/hooks/usePinLookup";

/** Digits → DD/MM/YYYY as the visitor types. */
function formatDob(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

const digits = (v: string, n: number) => v.replace(/\D/g, "").slice(0, n);

type Stations = {
  location: string;
  state: "idle" | "loading" | "ready" | "error";
  list: PoliceStation[];
};

export function PersonalStep({ wizard }: { wizard: ApplyWizard }) {
  const values = wizard.data.personal;
  const { updatePersonal } = wizard;
  const form = useStepForm<PersonalDetails>(
    values,
    personalSchema,
    wizard.updatePersonal,
  );
  const { busy, run } = useSubmitLock();
  const [alert, setAlert] = useState<string | null>(null);
  const [stations, setStations] = useState<Stations>({
    location: "",
    state: "idle",
    list: [],
  });

  // Police stations depend on the current-address city and state.
  const city = values.city.trim();

  useEffect(() => {
    if (!city) {
      setStations({
        location: "",
        state: "idle",
        list: [],
      });
      return;
    }

    let cancelled = false;

    setStations({
      location: city,
      state: "loading",
      list: [],
    });

    applicationAdapter.getPoliceStations(city).then((result) => {
      if (cancelled) return;

      setStations({
        location: city,
        state: result.ok ? "ready" : "error",
        list: result.ok ? result.data : [],
      });
    });

    return () => {
      cancelled = true;
    };
  }, [city]);

  // Drop a selected station that is not in the list for the new PIN code
  useEffect(() => {
    if (
      stations.state === "ready" &&
      values.policeStationName &&
      !stations.list.some((s) => s.name === values.policeStationName)
    ) {
      updatePersonal({ policeStationName: "" });
    }
  }, [stations, values.policeStationName, updatePersonal]);

  const stationPlaceholder = !city
    ? "Enter your city first"
    : stations.state === "loading"
      ? "Loading police stations…"
      : stations.state === "error"
        ? "Could not load — please try again"
        : stations.list.length
          ? "Select police station"
          : "No stations found for this city";

  const editing = wizard.editing === "personal";

  // City and state from the PIN code; values the visitor typed are never overwritten
  const currentPin = usePinLookup(
    values.zipCode,
    values.city,
    values.state,
    (p) => {
      if (p.city !== undefined) form.set("city", p.city);
      if (p.state !== undefined) form.set("state", p.state);
    },
  );
  const permanentPin = usePinLookup(
    values.isAddressPermanent === "no" ? values.permanentPinCode : "",
    values.permanentCity,
    values.permanentState,
    (p) => {
      if (p.city !== undefined) form.set("permanentCity", p.city);
      if (p.state !== undefined) form.set("permanentState", p.state);
    },
  );

  // Opened because a change elsewhere made this section invalid: show what needs attention
  useEffect(() => {
    if (wizard.editDependency) form.validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = () => {
    setAlert(null);
    if (!form.validate()) return;
    if (editing && !wizard.sectionChanged("personal"))
      return wizard.completeEdit();
    void run(async () => {
      const res = await applicationAdapter.savePersonalDetails(values, {
        isPsGovEmp: wizard.data.family.isPsGovEmp,
      });
      if (res.ok) wizard.next();
      else {
        setAlert(res.message);
        form.applyServerErrors(res.fieldErrors);
      }
    });
  };

  const needsOrganisation = ORGANISATION_REQUIRED_FOR.includes(
    values.employmentType,
  );

  return (
    <StepFrame
      title="Personal details"
      description="Your address and personal information, as on your documents."
      onSubmit={onSubmit}
      onBack={editing ? wizard.cancelEdit : wizard.back}
      backLabel={editing ? APPLY_CONTENT.edit.cancelLabel : undefined}
      submitLabel={editing ? APPLY_CONTENT.edit.saveLabel : undefined}
      busy={busy}
      busyLabel="Saving…"
      alert={alert ? { tone: "error", message: alert } : null}
      formRef={form.formRef}
      errorCount={form.errorCount}
    >
      <div className="space-y-6">
        <FieldSection title="Current address">
          <TextAreaField
            label="Address"
            autoComplete="street-address"
            placeholder="House no., building, street, area"
            required
            maxLength={250}
            rows={3}
            className="!min-h-[6.75rem]"
            {...form.field("address")}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="PIN code"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="395008"
              required
              maxLength={6}
              hint={pinLookupHint(currentPin)}
              {...form.field("zipCode")}
              onChange={(e) => {
                const nextPin = digits(e.target.value, 6);
                if (nextPin.length === 6 && nextPin !== values.zipCode) {
                  form.set("city", "");
                  form.set("state", "");
                }

                form.set("zipCode", nextPin);
              }}
            />
            <TextField
              label="City"
              autoComplete="address-level2"
              placeholder="City"
              required
              maxLength={100}
              {...form.field("city")}
            />
            <SelectField
              label="State"
              autoComplete="address-level1"
              required
              placeholder="Select state"
              options={stateOptions}
              {...form.field("state")}
            />
          </div>
          <CityChoices
            lookup={currentPin}
            value={values.city}
            onPick={(c) => form.set("city", c)}
          />
          <TextField
            label="Nearest police station"
            required
            placeholder={
              stations.state === "loading"
                ? "Loading stations... You can also type"
                : stations.state === "ready" && stations.list.length > 0
                  ? "Select or type police station name"
                  : "Enter police station name"
            }
            maxLength={150}
            list="police-station-options"
            {...form.field("policeStationName")}
          />

          <datalist id="police-station-options">
            {stations.list.map((station) => (
              <option key={station.id} value={station.name} />
            ))}
          </datalist>

          {stations.state === "error" && (
            <p className="text-small text-ink-500">
              Police stations could not be loaded. Please enter the station name
              manually.
            </p>
          )}
          <ChoiceGroup
            legend="Is this also your permanent address?"
            required
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            {...form.choice("isAddressPermanent")}
          />
        </FieldSection>

        {values.isAddressPermanent === "no" && (
          <FieldSection title="Permanent address">
            <TextAreaField
              label="Permanent address"
              placeholder="House no., building, street, area"
              required
              maxLength={250}
              rows={3}
              className="!min-h-[6.75rem]"
              {...form.field("permanentAddress")}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField
                label="PIN code"
                inputMode="numeric"
                placeholder="395008"
                required
                maxLength={6}
                hint={pinLookupHint(permanentPin)}
                {...form.field("permanentPinCode")}
                onChange={(e) => {
                  const nextPin = digits(e.target.value, 6);

                  if (
                    nextPin.length === 6 &&
                    nextPin !== values.permanentPinCode
                  ) {
                    form.set("permanentCity", "");
                    form.set("permanentState", "");
                  }

                  form.set("permanentPinCode", nextPin);
                }}
              />
              <TextField
                label="City"
                placeholder="City"
                required
                maxLength={100}
                {...form.field("permanentCity")}
              />
              <SelectField
                label="State"
                required
                placeholder="Select state"
                options={stateOptions}
                {...form.field("permanentState")}
              />
            </div>
            <CityChoices
              lookup={permanentPin}
              value={values.permanentCity}
              onPick={(c) => form.set("permanentCity", c)}
            />
          </FieldSection>
        )}

        <FieldSection title="About you">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Gender"
              required
              placeholder="Select gender"
              options={genderOptions}
              {...form.field("gender")}
            />
            <TextField
              label="Date of birth"
              inputMode="numeric"
              autoComplete="bday"
              placeholder="DD/MM/YYYY"
              required
              maxLength={10}
              {...form.field("dateOfBirth")}
              onChange={(e) =>
                form.set("dateOfBirth", formatDob(e.target.value))
              }
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="Birth city / village / town"
              placeholder="City, village or town"
              required
              maxLength={100}
              {...form.field("birthCity")}
            />
            <TextField
              label="Birth district"
              placeholder="District"
              required
              maxLength={100}
              {...form.field("birthDistrict")}
            />
            <SelectField
              label="Birth state"
              required
              placeholder="Select state"
              options={stateOptions}
              {...form.field("birthState")}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Education"
              required
              placeholder="Select education"
              options={educationOptions}
              {...form.field("educationQualification")}
            />
            <SelectField
              label="Employment type"
              required
              placeholder="Select employment"
              options={employmentOptions}
              {...form.field("employmentType")}
            />
          </div>
          {needsOrganisation && (
            <TextField
              label="Organisation name"
              autoComplete="organization"
              placeholder="Employer / organisation"
              required
              maxLength={150}
              {...form.field("organisationName")}
            />
          )}
        </FieldSection>
      </div>
    </StepFrame>
  );
}

/** Other districts the PIN code belongs to, offered when the lookup is ambiguous. */
function CityChoices({
  lookup,
  value,
  onPick,
}: {
  lookup: PinLookup;
  value: string;
  onPick: (city: string) => void;
}) {
  const others = lookup.cities.filter((c) => c !== value);
  if (lookup.cities.length < 2 || !others.length) return null;
  return (
    <div className="-mt-1 flex flex-wrap items-center gap-2 text-small">
      <span className="text-ink-500">This PIN code also covers:</span>
      {others.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onPick(c)}
          className="rounded-full border border-navy-100 bg-navy-50/60 px-3 py-1 font-medium text-navy-700 transition-colors hover:bg-navy-50"
        >
          {c}
        </button>
      ))}
    </div>
  );
}
