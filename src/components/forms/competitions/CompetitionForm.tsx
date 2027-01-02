"use client";

import { CompetitionForm as CompetitionFormApi } from "@/hooks/dashboard/competitions";

import FormContentWrapper from "../base/FormContentWrapper";
import BasicInformationSection from "./BasicInformationSection";
import CompetitionClassificationSection from "./CompetitionClassificationSection";
import ScopeAndLocationSection from "./ScopeAndLocationSection";
import { BaseForm } from "../base";

interface Props {
  form: CompetitionFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const CompetitionForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-8">
        <div>
          <BasicInformationSection form={form} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:grid-cols-6">
            <CompetitionClassificationSection form={form} />
          </div>

          <div className="lg:grid-cols-6">
            <ScopeAndLocationSection form={form} />
          </div>
        </div>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default CompetitionForm;
