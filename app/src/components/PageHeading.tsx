interface Props { eyebrow: string; title: string; description: string; aside?: string }

export function PageHeading({ eyebrow, title, description, aside }: Props) {
  return <header className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{description}</p></div>{aside && <span className="heading-aside">{aside}</span>}</header>;
}
