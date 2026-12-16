import SiteHeader from "@/components/SiteHeader";
import Spinner from "@/components/Spinner";

export default function Loading() {
  return (
    <>
      <SiteHeader />
      <main className="page-loading">
        <Spinner />
      </main>
    </>
  );
}
