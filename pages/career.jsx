export function getServerSideProps() {
  return {
    redirect: { destination: "/career-opportunities", permanent: false },
  };
}
export default function CareerRedirect() {
  return null;
}
