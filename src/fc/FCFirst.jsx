export default function FCFirst(props) {
  let name = props.name;
  return (
    <div>
      Hi from my first functional component!
      <br />
      {name.toUpperCase()}
    </div>
  );
}
