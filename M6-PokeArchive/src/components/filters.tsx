"use client";
import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import type { browse } from "@/lib/catalogue";
type Props = Omit<ReturnType<typeof browse>, "results"> & { action: string };
export function Filters({ fields, sorts, values, action }: Props) {
  return (
    <Form
      action={action}
      scroll={false}
      className="filters"
      role="search"
      onChange={(event) => {
        if (event.target instanceof HTMLSelectElement)
          event.currentTarget.requestSubmit();
      }}
    >
      <label className="col-span-full sm:col-span-2">
        Game title
        <input
          type="search"
          name="q"
          defaultValue={values.q}
          placeholder="Search by title…"
        />
      </label>
      {fields.map(({ name, label, options }) => (
        <label key={name}>
          {label}
          <select name={name} defaultValue={values[name]}>
            <option value="">All</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}
      <label>
        Sort by
        <select name="sort" defaultValue={values.sort}>
          {sorts.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex items-center gap-4 col-span-full sm:col-span-2">
        <button className="button" type="submit">
          <Search size={16} />
          Search
        </button>
        <Link
          href={action}
          scroll={false}
          onClick={(e) => e.currentTarget.closest("form")?.reset()}
        >
          Clear filters
        </Link>
      </div>
    </Form>
  );
}
