import { namedImageMap, NamedImageNames } from "../infrastructure/namedImages";

export type LogoProps = {
  name?: string;
  size?: 'large-rec' | 'large-sq' | 'small';
  to?: string;
};
export function Logo(props: LogoProps) {
  const {
    name = '',
    size = 'small',
    to,
  } = props;

  // const effectiveClassName = classNames(style.Logo, {
  //   [style.large_rec]: size === 'large-rec',
  //   [style.large_sq]: size === 'large-sq',
  //   [style.small]: size === 'small',
  // });
  const image = namedImageMap[name as NamedImageNames];
  if (to != null) {
    return (
      <a href={to} target="_blank" className={size}>
        <img src={image} />
      </a>
    );
  }
  return (
    <div className={size}>
      <img src={image} />
    </div>
  );
}