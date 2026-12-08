import NotFoundContent, { NOT_FOUND_STAGE_CLS } from "../NotFoundContent";

export default function PublicNotFound() {
  return (
    <section className={NOT_FOUND_STAGE_CLS}>
      <NotFoundContent />
    </section>
  );
}
