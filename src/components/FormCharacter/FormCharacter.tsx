interface FormCharacterProps {
  onSearch: (id: string) => void;
}

function FormCharacter({ onSearch }: FormCharacterProps) {
  const handleSearch = (formData: FormData) => {
    const id = formData.get("id") as string;
    onSearch(id);
  };

  return (
    <form action={handleSearch}>
      <input type="text" name="id" placeholder="Enter character ID" />
      <button type="submit">Search</button>
    </form>
  );
}

export default FormCharacter;
