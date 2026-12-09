import { EmptyState, PageHeader } from "@/components/public/page-elements";

type InformationPageProps = {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  emptyTitle?: string;
  emptyDescription?: string;
};

export function InformationPage({ title, description, breadcrumbs, emptyTitle, emptyDescription }: InformationPageProps) {
  return (
    <>
      <PageHeader title={title} description={description} breadcrumbs={breadcrumbs} />
      <div className="container-page py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <EmptyState title={emptyTitle} description={emptyDescription} />
        </div>
      </div>
    </>
  );
}
