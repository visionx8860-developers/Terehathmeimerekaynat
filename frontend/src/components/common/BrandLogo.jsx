
export default function BrandLogo() {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="Tere Haath Mein Meri Kaynat"
        className="h-12 w-12 rounded-xl object-contain"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      <div>
        <h1 className="text-lg font-bold text-brand">
          Tere Haath Mein
        </h1>
        <p className="text-sm text-brand-light">
          Meri Kaynat
        </p>
      </div>
    </div>
  );
}
