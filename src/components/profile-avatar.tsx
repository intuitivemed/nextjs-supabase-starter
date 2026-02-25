type Size = "sm" | "md" | "lg";

const sizePx: Record<Size, number> = {
  sm: 32,
  md: 48,
  lg: 80,
};

const textClasses: Record<Size, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-xl",
};

export default function ProfileAvatar({
  photoUrl,
  firstName,
  lastName,
  size = "md",
}: {
  photoUrl: string | null;
  firstName: string;
  lastName: string;
  size?: Size;
}) {
  const px = sizePx[size];
  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "?";

  if (photoUrl) {
    return (
      <div
        style={{ width: px, height: px, minWidth: px, minHeight: px, borderRadius: "50%", overflow: "hidden" }}
        className="shrink-0"
      >
        <img
          src={photoUrl}
          alt={`${firstName} ${lastName}`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: px, height: px, minWidth: px, minHeight: px }}
      className={`${textClasses[size]} flex shrink-0 items-center justify-center rounded-full bg-zinc-200 font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400`}
    >
      {initials}
    </div>
  );
}
