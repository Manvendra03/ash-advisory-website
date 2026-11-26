import { CONTACT_INFO } from "@/constants/contact";
import { CAREERS_PAGE } from "@/constants/pages";

export function CvBox() {
  const { title, textBefore, textAfter } = CAREERS_PAGE.cvBox;

  return (
    <div className="rounded-card bg-bg-soft p-11.5 text-center">
      <h3 className="mb-2 text-title">{title}</h3>
      <p>
        {textBefore}{" "}
        <a
          href={CONTACT_INFO.careersEmailHref}
          className="font-medium wrap-anywhere text-primary underline underline-offset-4"
        >
          {CONTACT_INFO.careersEmail}
        </a>{" "}
        {textAfter}
      </p>
    </div>
  );
}
