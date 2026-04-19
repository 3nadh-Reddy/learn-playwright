import { type SearchBarProps } from "../Types/types";
export default function SearchBar({ searchTerm, setSearchTerm, usedFor }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        value={searchTerm}
        type="text"
        placeholder={`Search ${usedFor === "question" ? "questions" : "users"}...`}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}