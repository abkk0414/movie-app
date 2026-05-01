import { FC } from "react";

import { useGetWatchProvidersQuery } from "@/services/TMDB";
import { maxWidth } from "@/styles";

interface Provider {
  logo_path: string;
  provider_id: number;
  provider_name: string;
}

interface RegionData {
  link?: string;
  flatrate?: Provider[];
  rent?: Provider[];
  buy?: Provider[];
}

interface Props {
  category: string;
  id: number;
}

const REGIONS: { code: string; label: string }[] = [
  { code: "IN", label: "India" },
  { code: "US", label: "United States" },
];

const hasProviders = (r?: RegionData) =>
  !!r &&
  ((r.flatrate?.length ?? 0) +
    (r.rent?.length ?? 0) +
    (r.buy?.length ?? 0) >
    0);

const WatchProviders: FC<Props> = ({ category, id }) => {
  const { data, isLoading } = useGetWatchProvidersQuery({ category, id });

  if (isLoading) return null;

  const regions = REGIONS.map((r) => ({
    ...r,
    data: data?.results?.[r.code] as RegionData | undefined,
  }));
  const available = regions.filter((r) => hasProviders(r.data));

  return (
    <section className={`${maxWidth} font-nunito py-8`}>
      <h3 className="sm:text-[22.25px] xs:text-[20px] text-[18.75px] dark:text-gray-50 text-gray-900 sm:font-bold font-semibold mb-5">
        Where to watch
      </h3>

      {available.length === 0 ? (
        <p className="dark:text-gray-300 text-gray-700 text-[14.5px]">
          Not currently available on any streaming service in{" "}
          {REGIONS.map((r) => r.label).join(" or ")}. Check back later or try
          your usual app.
        </p>
      ) : (
        <div className="flex flex-col gap-7">
          {available.map((r) => (
            <RegionBlock
              key={r.code}
              label={r.label}
              data={r.data as RegionData}
            />
          ))}
        </div>
      )}

      {available.length > 0 && (
        <p className="text-[12px] dark:text-gray-500 text-gray-500 mt-5">
          Data from JustWatch via TMDB.
        </p>
      )}
    </section>
  );
};

const RegionBlock: FC<{ label: string; data: RegionData }> = ({
  label,
  data,
}) => (
  <div className="flex flex-col gap-4">
    <h4 className="text-[15px] font-semibold dark:text-gray-200 text-gray-800">
      {label}
    </h4>
    <ProviderRow label="Stream" providers={data.flatrate ?? []} link={data.link} />
    <ProviderRow label="Rent" providers={data.rent ?? []} link={data.link} />
    <ProviderRow label="Buy" providers={data.buy ?? []} link={data.link} />
  </div>
);

const ProviderRow: FC<{
  label: string;
  providers: Provider[];
  link?: string;
}> = ({ label, providers, link }) => {
  if (providers.length === 0) return null;

  return (
    <div className="flex flex-col xs:flex-row xs:items-center gap-3">
      <span className="min-w-[60px] text-[13.5px] font-semibold uppercase tracking-wider dark:text-gray-300 text-gray-700">
        {label}
      </span>
      <div className="flex flex-row flex-wrap gap-3">
        {providers.map((p) => {
          const content = (
            <>
              <img
                src={`https://image.tmdb.org/t/p/original${p.logo_path}`}
                alt={p.provider_name}
                className="w-10 h-10 rounded-lg object-cover"
                loading="lazy"
              />
              <span className="text-[13.5px] dark:text-gray-200 text-gray-800 font-medium">
                {p.provider_name}
              </span>
            </>
          );
          const classes =
            "flex items-center gap-2 py-1 pr-3 pl-1 rounded-full dark:bg-[#1f1f1f] bg-[#f5f5f5] hover:-translate-y-[2px] transition-all duration-300 shadow-sm";

          return link ? (
            <a
              key={p.provider_id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={classes}
            >
              {content}
            </a>
          ) : (
            <div key={p.provider_id} className={classes}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WatchProviders;
