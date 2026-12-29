/** "Türkçe ad — İkinci ad" → üstte büyük, altta küçük iki satır */
export function ProductName({ name }: { name: string }) {
  const [main, ...rest] = name.split(' — ');
  return (
    <>
      <span className="block">{main}</span>
      {rest.length > 0 && (
        <span className="block text-[11px] leading-tight font-normal text-[#646A64]">
          {rest.join(' — ')}
        </span>
      )}
    </>
  );
}
