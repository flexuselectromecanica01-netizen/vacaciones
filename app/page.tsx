"use client";

import { useEffect, useState } from "react";

type Vacation = {
  person: string;
  date: string;
};

export default function Home() {
  const [person, setPerson] = useState("");
  const [date, setDate] = useState("");
  const [vacations, setVacations] = useState<Vacation[]>([]);

  useEffect(() => {
    const savedVacations = localStorage.getItem("vacations");

    if (savedVacations) {
      setVacations(JSON.parse(savedVacations));
    }
  }, []);

  const handleSave = () => {
    if (!person || !date) {
      alert("Please enter a person and a date");
      return;
    }

    const newVacation: Vacation = {
      person,
      date,
    };

    const updatedVacations = [...vacations, newVacation];

    setVacations(updatedVacations);
    localStorage.setItem("vacations", JSON.stringify(updatedVacations));

    setPerson("");
    setDate("");
  };

  const handleDelete = (index: number) => {
    const updatedVacations = vacations.filter((_, i) => i !== index);

    setVacations(updatedVacations);
    localStorage.setItem("vacations", JSON.stringify(updatedVacations));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-gray-100 to-slate-200 px-6 py-10">
      <section className="mx-auto w-full max-w-2xl">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
            Vacation Management
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
            Vacations
          </h1>

          <p className="mt-3 text-gray-600">
            Register a person and save their vacation date locally.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-200">
          <div className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Person name
              </label>

              <input
                type="text"
                placeholder="Example: Diego Trejo"
                value={person}
                onChange={(e) => setPerson(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Vacation date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
              />
            </div>

            <button
              onClick={handleSave}
              className="mt-2 rounded-xl bg-emerald-600 px-4 py-3 font-bold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              Save Vacation
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-200">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Registered vacations
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Total records: {vacations.length}
              </p>
            </div>
          </div>

          {vacations.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
              <p className="font-semibold text-gray-700">
                No vacations registered yet.
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Add a person and a date to see the record here.
              </p>
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {vacations.map((vacation, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 transition hover:bg-emerald-50"
                >
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {vacation.person}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      Date:{" "}
                      <span className="font-semibold text-emerald-700">
                        {vacation.date}
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(index)}
                    className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-200"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}