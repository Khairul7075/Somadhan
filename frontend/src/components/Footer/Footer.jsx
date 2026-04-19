export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-4">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <p className="mb-0">
              © {new Date().getFullYear()} Somadhan. Trusted local service providers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
