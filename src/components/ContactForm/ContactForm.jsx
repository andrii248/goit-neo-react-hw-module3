import { ErrorMessage, Field, Form, Formik } from "formik";
import css from "./ContactForm.module.css";
import { nanoid } from "nanoid/non-secure";
import { object, string } from "yup";

const ContactSchema = object({
  name: string()
    .min(3, "Name is too short, 3 characters is minimum")
    .max(50, "Name is too long, 50 characters is maximum")
    .required("Name is required"),

  number: string()
    .min(3, "Number is too short, 3 characters is minimum")
    .max(50, "Number is too long, 50 characters is maximum")
    .matches(/^[0-9\-]+$/, "Only digits and hyphens allowed")
    .required("Number is required"),
});

const initialValues = {
  name: "",
  number: "",
};

export default function ContactForm({ handleFormSubmit }) {
  const handleSubmit = (values) => {
    const newContact = {
      name: values.name,
      number: values.number,
      id: nanoid(),
    };

    handleFormSubmit(newContact);
  };
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={ContactSchema}
    >
      <Form className={css.contactForm}>
        <label htmlFor="name" className={css.searchLabel}>
          Name
        </label>
        <Field type="text" name="name" className={css.contactField} />
        <ErrorMessage
          name="name"
          component="span"
          className={css.formikError}
        />

        <label htmlFor="number" className={css.searchLabel}>
          Number
        </label>
        <Field type="text" name="number" className={css.contactField} />
        <ErrorMessage
          name="number"
          component="span"
          className={css.formikError}
        />
        <button type="submit" className={css.addContactBtn}>
          Add contact
        </button>
      </Form>
    </Formik>
  );
}
