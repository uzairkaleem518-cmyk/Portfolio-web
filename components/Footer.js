export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 py-8">
      <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Uzair Kaleem. All rights reserved.</p>

        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" className="hover:text-blue-600 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" className="hover:text-blue-600 transition-colors">
            LinkedIn
          </a>
          <a href="mailto:uzair@example.com" className="hover:text-blue-600 transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}