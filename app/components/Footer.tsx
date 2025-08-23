export default function Footer() {
  return (
    <footer className="py-6 bg-gray-950 text-gray-400 text-center mt-12">
      <p>
        © {new Date().getFullYear()} Tanvir Mahtab Rafat. All rights reserved.
      </p>
      <p className="text-sm mt-2">
        Built with Next.js, Tailwind CSS, and Framer Motion.
      </p>
    </footer>
  );
}
