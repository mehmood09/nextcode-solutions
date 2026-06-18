export default function InventorySystemCaseStudy() {
  return (
    <main className="px-6 py-16 max-w-5xl mx-auto text-white">

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-green-400">
        Inventory Management System
      </h1>

      <p className="mt-4 text-gray-400 text-lg">
        A business inventory management solution designed to track products,
        monitor stock levels, manage suppliers, and generate detailed reports
        for efficient business operations.
      </p>

      {/* Problem */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">🚨 Problem</h2>

        <p className="mt-3 text-gray-400">
          Many businesses rely on spreadsheets and manual record keeping for
          inventory management, resulting in stock discrepancies, delayed
          reporting, and poor visibility into inventory levels.
        </p>
      </section>

      {/* Solution */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">💡 Solution</h2>

        <p className="mt-3 text-gray-400">
          I developed a centralized inventory management platform that enables
          businesses to track stock movements, manage suppliers, monitor
          inventory levels, and generate real-time reports for better decision-making.
        </p>
      </section>

      {/* Key Features */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">⚙️ Key Features</h2>

        <div className="grid md:grid-cols-2 gap-4 mt-4">

          {[
            "Product Management",
            "Category Management",
            "Supplier Management",
            "Stock In / Stock Out Tracking",
            "Inventory Monitoring",
            "Purchase Records",
            "Low Stock Alerts",
            "Search & Filtering",
            "PDF Report Generation",
            "Excel Export Reports"
          ].map((item, index) => (
            <div
              key={index}
              className="p-4 bg-[#111] border border-gray-800 rounded-xl"
            >
              {item}
            </div>
          ))}

        </div>
      </section>

      {/* Tech Stack */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">🛠 Tech Stack</h2>

        <div className="flex flex-wrap gap-3 mt-4">

          {[
            "Django",
            "Python",
            "JavaScript",
            "Bootstrap",
            "SQL Server",
            "HTML",
            "CSS"
          ].map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-800 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}

        </div>
      </section>

      {/* Architecture */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">🏗 Architecture</h2>

        <div className="mt-4 p-5 bg-[#111] border border-gray-800 rounded-xl">

          <p className="text-gray-400">
            Users → Django Application → Inventory Business Logic →
            SQL Server Database → Reports & Analytics
          </p>

        </div>
      </section>

      {/* Business Impact */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">📊 Business Impact</h2>

        <p className="mt-3 text-gray-400">
          Improved inventory accuracy, reduced stock shortages,
          streamlined inventory operations, and enabled faster reporting
          for management teams.
        </p>
      </section>

      {/* My Contribution */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">👨‍💻 My Contribution</h2>

        <p className="mt-3 text-gray-400">
          Designed the database schema, implemented inventory workflows,
          developed reporting modules, created stock tracking mechanisms,
          and delivered a complete inventory management solution.
        </p>
      </section>

      {/* Screenshots */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">📸 Screenshots</h2>

        <div className="grid md:grid-cols-2 gap-4 mt-4">

          <div className="h-48 bg-gray-900 rounded-xl flex items-center justify-center text-gray-500">
            Inventory Dashboard
          </div>

          <div className="h-48 bg-gray-900 rounded-xl flex items-center justify-center text-gray-500">
            Product Management Module
          </div>

        </div>
      </section>

      {/* Links */}
      <section className="mt-10 flex gap-4 flex-wrap">

        <a
          href="#"
          className="px-5 py-3 bg-green-500 text-black rounded-xl font-semibold"
        >
          Live Demo
        </a>

        <a
          href="#"
          className="px-5 py-3 border border-gray-600 rounded-xl"
        >
          GitHub Repository
        </a>

      </section>

    </main>
  );
}