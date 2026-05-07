export interface ContactType {
  id?: string;
  email?: string;
  name?: string;
  userId?: string | undefined;
}

export type DeleteButtonProps = {
  action: (
    prevState: any,
    formData: FormData,
  ) => Promise<{ success: boolean } | { error: string }>;
  contact?: ContactType;
};

export type ContactFormProps = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
};
