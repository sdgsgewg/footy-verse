import Image from "next/image";

interface Props {
  label: string;
  content: {
    imageUrl?: string | null;
    text: string | number | null;
  };
}

const RecordData = ({ label, content }: Props) => {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>

      <div className="flex items-center gap-1.5">
        {content.imageUrl && (
          <Image
            src={content.imageUrl}
            alt={content.text?.toString() ?? "-"}
            width={20}
            height={14}
            className="rounded-xs border"
          />
        )}

        <span className="font-semibold">{content.text ?? "-"}</span>
      </div>
    </div>
  );
};

export default RecordData;
