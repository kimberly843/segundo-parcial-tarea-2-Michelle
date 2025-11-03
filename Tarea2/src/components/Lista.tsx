type Props = {
  items: string[];
};

export const NameList = ({ items }: Props) => {
  return (
    <ol>
      {items.map((person, i) => (
        <li key={i}>{person}</li>
      ))}
    </ol>
  );
};
