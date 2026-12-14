import Head from "next/head";
import Link from "next/link";

export default function RecruitmentPrivacy() {
  return <main className="mx-auto max-w-3xl px-6 py-14 text-gray-700">
    <Head><title>Recruitment Privacy Notice | Pranto Agro</title></Head>
    <h1 className="text-3xl font-bold text-primary">Recruitment Privacy Notice</h1>
    <div className="mt-8 space-y-7 leading-8">
      <section><h2 className="text-xl font-semibold text-gray-900">Information collected</h2><p>When you apply to Pranto Agro Research &amp; Development Initiatives, the application form collects your contact details, education, experience, availability, CV and any optional information you choose to provide.</p></section>
      <section><h2 className="text-xl font-semibold text-gray-900">Recruitment use and storage</h2><p>Your information is used to review your application and contact you about recruitment. Application details are stored in our PostgreSQL database (Neon) and CV files are stored privately in Cloudinary. Authorized staff can review applications and access CVs through the administration panel.</p></section>
      <section><h2 className="text-xl font-semibold text-gray-900">Retention and requests</h2><p>Closing a job does not automatically delete its applications. Permanently deleting a job removes its applications and queues its CV files for deletion. For questions, corrections or deletion requests concerning your application, contact <a className="text-primary underline" href="mailto:prantoagrobd@gmail.com">prantoagrobd@gmail.com</a>.</p></section>
      <Link className="inline-block font-semibold text-primary underline" href="/career-opportunities">Back to careers</Link>
    </div>
  </main>;
}
