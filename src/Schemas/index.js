import * as yup from 'yup'

export const validationSchema=yup.object({
    personalDetails:yup.object({
        name:yup.string().required("Name is required"),
        jobTitle:yup.string().required("Job is required"),
        location:yup.string().required("Location is required"),
        email:yup.string().email("invalid email"),
      phone:yup.string().matches(/^[0-9]{10}$/, "Phone must be exactly 10 digits"),
        github:yup.string().url("invalid link").nullable(),
      linkedIn:yup.string().url("invalid link").nullable(),
      portfolio:yup.string().url("invalid link").nullable()
    }),
    education:yup.object({
      course:yup.string().nullable(),
      college:yup.string().nullable(),
      university:yup.string().nullable(),
      year:yup.string().nullable()
    }),
    experience:yup.object({
      job:yup.string().nullable(),
      company:yup.string().nullable(),
      location:yup.string().nullable(),
      duration:yup.string().nullable()
    }
    ),
    skills:yup.array().min(2,"Atleast two skills ae required"),
    summary:yup.string().min(20,"Atleast 20 characters are required")
})