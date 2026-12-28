export default function Empty({ title, text }: { title: string; text: string }) {
  return (<><h1 className="text-5xl">{title}</h1><p className="mt-4 max-w-prose text-mist">{text}</p></>);
}
