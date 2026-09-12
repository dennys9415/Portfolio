export default function Footer() {
  return (
    <footer className="border-t border-term-border py-8">
      <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-zinc-600 sm:flex-row">
        <p>
          <span className="text-green/60">//</span> built by Dennys Cedeño — with
          Next.js &amp; a lot of coffee
        </p>
        <p>© {new Date().getFullYear()} · dennys@singularity</p>
      </div>
    </footer>
  );
}
