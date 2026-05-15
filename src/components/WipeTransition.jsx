export default function WipeTransition({ phase }) {
  return (
    <div id="wipe" className={phase || ''} />
  );
}
