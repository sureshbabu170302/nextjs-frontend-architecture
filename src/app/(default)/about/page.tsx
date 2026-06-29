export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="max-w-2xl">
        <span className="text-sm uppercase font-bold tracking-wider text-blue-600">Our Story</span>
        <h1 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4">About DevApp</h1>
        <p className="text-gray-600 leading-relaxed">
          We designed this system to showcase modular folder routing. This page is located at{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm">
            src/app/(default)/about/page.tsx
          </code>
          , but resolves beautifully to{" "}
          <code className="bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded text-sm">/about</code> in
          the URL bar.
        </p>
      </div>
    </div>
  );
}
