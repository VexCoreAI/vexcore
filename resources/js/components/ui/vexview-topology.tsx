export function VexViewTopology() {
    return (
        <figure className="border border-[#c9c2b4] bg-[#ebe6d9] p-4 sm:p-5">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#c9c2b4] pb-3 text-xs text-[#4f544e]">
                <span>Illustrative topology</span>
                <span className="font-mono text-[#5d625c]">MNDP / LLDP</span>
            </figcaption>

            <svg
                className="mt-3 block h-auto w-full"
                viewBox="0 0 560 350"
                role="img"
                aria-labelledby="vexview-topology-title vexview-topology-description"
            >
                <title id="vexview-topology-title">Example RouterOS network topology</title>
                <desc id="vexview-topology-description">
                    An illustrative RouterOS gateway connected to a switch, an access point, and another router.
                </desc>

                <path
                    d="M280 94v48M280 142H94v56M280 142v56M280 142h186v56"
                    fill="none"
                    stroke="#8a887f"
                    strokeWidth="1.5"
                />
                <path d="M280 142v56" fill="none" stroke="#a5331d" strokeWidth="2.5" />

                <rect x="195" y="26" width="170" height="68" fill="#171915" />
                <text x="214" y="51" fill="#d5a99b" fontFamily="ui-monospace, monospace" fontSize="11">
                    ROUTEROS
                </text>
                <text
                    x="214"
                    y="76"
                    fill="#f3efe3"
                    fontFamily="ui-sans-serif, system-ui"
                    fontSize="17"
                    fontWeight="600"
                >
                    Gateway
                </text>

                <rect x="22" y="198" width="144" height="72" fill="#f3efe3" stroke="#7c7b72" strokeWidth="1.5" />
                <text x="40" y="224" fill="#5d625c" fontFamily="ui-monospace, monospace" fontSize="10">
                    NEIGHBOR 01
                </text>
                <text
                    x="40"
                    y="249"
                    fill="#171915"
                    fontFamily="ui-sans-serif, system-ui"
                    fontSize="15"
                    fontWeight="600"
                >
                    Switch
                </text>

                <rect x="208" y="198" width="144" height="72" fill="#f3efe3" stroke="#a5331d" strokeWidth="2" />
                <text x="226" y="224" fill="#a5331d" fontFamily="ui-monospace, monospace" fontSize="10">
                    NEIGHBOR 02
                </text>
                <text
                    x="226"
                    y="249"
                    fill="#171915"
                    fontFamily="ui-sans-serif, system-ui"
                    fontSize="15"
                    fontWeight="600"
                >
                    Access point
                </text>

                <rect x="394" y="198" width="144" height="72" fill="#f3efe3" stroke="#7c7b72" strokeWidth="1.5" />
                <text x="412" y="224" fill="#5d625c" fontFamily="ui-monospace, monospace" fontSize="10">
                    NEIGHBOR 03
                </text>
                <text
                    x="412"
                    y="249"
                    fill="#171915"
                    fontFamily="ui-sans-serif, system-ui"
                    fontSize="15"
                    fontWeight="600"
                >
                    Router
                </text>

                <path d="M22 306h516" fill="none" stroke="#c9c2b4" strokeWidth="1" />
                <text x="22" y="330" fill="#5d625c" fontFamily="ui-sans-serif, system-ui" fontSize="11">
                    Discovered devices and their links
                </text>
                <text
                    x="538"
                    y="330"
                    fill="#a5331d"
                    fontFamily="ui-monospace, monospace"
                    fontSize="10"
                    textAnchor="end"
                >
                    EXAMPLE
                </text>
            </svg>
        </figure>
    );
}
