import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import JobDetails from "@/components/recruitment/JobDetails";
import { database } from "@/lib/recruitment/server.mjs";
import { UUID_PATTERN } from "@/lib/recruitment/validation.mjs";
import { JOB_COMPANY_NAME } from "@/lib/recruitment/job-details.mjs";
import s from "@/styles/Recruitment.module.css";

export default function JobPage({ initialJob, loadError = false }) {
  const [job, setJob] = useState(initialJob);
  const [available, setAvailable] = useState(true);
  useEffect(() => {
    setJob(initialJob); setAvailable(true);
    if (!initialJob) return;
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch(`/api/recruitment/jobs/${initialJob.id}`, { signal: controller.signal });
        if (response.status === 404) { setAvailable(false); return; }
        if (response.ok) { const data = await response.json(); setJob(data.job); setAvailable(true); }
      } catch {  }
    }
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => { controller.abort(); clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, [initialJob]);
  if (loadError || !job) return <main className={s.scope + " " + s.main}><Head><title>Position unavailable | Pranto Agro Research & Development Initiatives</title><meta name="robots" content="noindex" /></Head><h1>Unable to load this position</h1><p className="my-6">Please try again shortly.</p><Link href="/career-opportunities" className={s.secondary}>All career opportunities</Link></main>;
  const url = `https://www.prantoardi.com/career-opportunities/${job.id}`;
  const employmentTypeMap = {
    "Full-time": "FULL_TIME",
    "Part-time": "PART_TIME",
    Contract: "CONTRACTOR",
    Internship: "INTERN",
  };
  const jobJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.published_date || (job.created_at ? String(job.created_at).slice(0, 10) : undefined),
    ...(job.deadline ? { validThrough: `${job.deadline}T23:59:59+06:00` } : {}),
    employmentType: employmentTypeMap[job.type] || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: JOB_COMPANY_NAME,
      sameAs: "https://www.prantoardi.com/",
      logo: "https://www.prantoardi.com/logo/logo.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "BD",
      },
    },
  };
  return <><Head><title>{job.title} | {JOB_COMPANY_NAME}</title><meta name="description" content={job.description.slice(0, 160)} /><link rel="canonical" href={url} /><meta property="og:title" content={job.title} /><meta property="og:description" content={job.description.slice(0, 160)} /><meta property="og:url" content={url} /><meta property="og:image" content="https://www.prantoardi.com/logo/logo.png" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobJsonLd) }} /></Head><JobDetails key={job.id} job={job} available={available} /></>;
}

export async function getServerSideProps({ params, res }) {
  res.setHeader("Cache-Control", "no-store");
  if (!UUID_PATTERN.test(params.id)) return { notFound: true };
  try {
    const { rows } = await database().query("select * from public.recruitment_open_jobs where id = $1 limit 1", [params.id]);
    const data = rows[0];
    if (!data) return { notFound: true };
    return { props: { initialJob: data } };
  } catch {
    res.statusCode = 503;
    return { props: { initialJob: null, loadError: true } };
  }
}
