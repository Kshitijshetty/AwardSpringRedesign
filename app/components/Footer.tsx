export default function Footer() {
  return (
    <footer className="bg-footer-bg text-white px-6 py-4 flex flex-wrap justify-between items-center gap-2 text-xs">
      <span>© 2024 AwardSpring™ All Rights Reserved</span>
      <div className="flex gap-3">
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>
        <span aria-hidden>·</span>
        <a href="#" className="hover:underline">
          Terms of Use
        </a>
      </div>
    </footer>
  );
}
