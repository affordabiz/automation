/** Longest credential kept on one line; anything longer may wrap normally. */
const MAX_KEEP = 40;

/**
 * "Name, PTIN-Certified Tax Professional": the line may only break after the
 * comma, so the credential stays whole on one line and reads with the name.
 */
export function NameCredential({ text }: { text: string }) {
  const cut = text.lastIndexOf(", ");
  const tail = cut === -1 ? "" : text.slice(cut + 2);
  if (!tail || tail.includes("\n") || tail.length > MAX_KEEP) return <>{text}</>;
  return (
    <>
      {text.slice(0, cut + 1)} <span className="whitespace-nowrap">{tail}</span>
    </>
  );
}
