import { useState } from "react";

const assetPathPrefix = "/assets";
const iconCheckmark = `${assetPathPrefix}/icon-checkmark.svg`;
const financeModuleIcon = `${assetPathPrefix}/icon-module-finance.svg`;
const credentialingModuleIcon = `${assetPathPrefix}/icon-module-credentialing.svg`;
const checkinModuleIcon = `${assetPathPrefix}/icon-module-checkin.svg`;
const monthlyPrices = {
  "50": "499",
  "100": "799",
  "100+": "Fale conosco",
} as const;

type CheckboxProps = {
  className?: string;
  state?: boolean;
  theme?: "light";
};

function Checkbox({ className, state = false, theme = "light" }: CheckboxProps) {
  const isStateAndLight = state && theme === "light";
  return (
    <button className={className || "block relative size-5"} id={isStateAndLight ? "node-1_58" : "node-1_56"}>
      <div className={`absolute inset-0 ${isStateAndLight ? "contents" : "bg-white border border-[#777] border-solid rounded-sm"}`} id={isStateAndLight ? "node-1_59" : "node-1_57"} data-name="checkbox">
        {isStateAndLight && (
          <>
            <div className="absolute bg-[#0dcc09] inset-0 rounded-sm" data-node-id="1:60" />
            <div className="absolute inset-[29.17%_19.93%_25.39%_16.67%]" data-node-id="1:61" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={iconCheckmark} />
            </div>
          </>
        )}
      </div>
    </button>
  );
}

export default function Planos() {
  const [teamSize, setTeamSize] = useState<"50" | "100" | "100+">("50");

  return (
    <div className="flex flex-col items-center bg-white px-4 pb-16 pt-20" data-node-id="37:556" data-name="Planos">
      <div className="flex w-full flex-col gap-2.5 items-center" data-node-id="1:6373" data-name="header">
        <div className="bg-[#e4f3fa] content-stretch flex items-start px-3 py-1.5 relative rounded-full shrink-0" data-node-id="1:6374" data-name="eyebrow">
          <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-primary text-base whitespace-nowrap" data-node-id="1:6375">
            Planos e Módulos
          </p>
        </div>
        <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight tracking-tighter sm:leading-[44px] relative shrink-0 text-pp-label-primary-900 text-3xl sm:text-[40px] text-center" data-node-id="1:6376">
          Acompanhe o ritmo da sua operação com uma gestão que se molda ao seu negócio.
        </p>
        <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight tracking-tight relative shrink-0 text-pp-palette-primary text-2xl text-center" data-node-id="1:6377">
          Comece com tudo que precisa, do completo ao avançado.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-3 items-center" data-node-id="1:6378" data-name="toggle-section">
        <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-base text-center whitespace-nowrap" data-node-id="1:6379">
          Quantos profissionais atuam na sua equipe?
        </p>
        <div className="bg-[#0072d5] content-stretch flex h-10 items-start overflow-clip p-0.5 relative rounded-full shrink-0" data-node-id="1:6380" data-name="pp-iOS-component-SegmentedPicker">
          {[
            { value: "50" as const, label: "Até 50" },
            { value: "100" as const, label: "Até 100" },
            { value: "100+" as const, label: "Mais de 100" },
          ].map((option) => {
            const isSelected = teamSize === option.value;

            return (
              <button
                type="button"
                className={`h-full relative shrink-0 w-37.5 ${
                  isSelected
                    ? "bg-[#e4f3fa] border-[0.5px] border-[rgba(0,0,0,0.04)] border-solid drop-shadow-[0px_3px_4px_rgba(0,0,0,0.12),0px_3px_0.5px_rgba(0,0,0,0.04)] rounded-full"
                    : "rounded-[7px]"
                }`}
                data-name="_SegmentedPicker-option"
                aria-pressed={isSelected}
                onClick={() => setTeamSize(option.value)}
                key={option.value}
              >
                <span
                  className={`-translate-y-1/2 [word-break:break-word] absolute flex flex-col h-4 justify-center leading-[0] left-[8px] right-[8px] text-base text-center top-1/2 tracking-[-0.2px] ${
                    isSelected
                      ? "font-['Roboto:Bold'] font-bold text-pp-palette-primary-900"
                      : "font-['Roboto:Regular'] font-normal text-white"
                  }`}
                 
                >
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-6 flex w-full max-w-302.5 flex-col items-stretch lg:flex-row lg:items-start" data-node-id="1:6383" data-name="plans-grid">
        <div className="bg-[#e4f3fa] border-2 border-[#1678dc] border-solid content-stretch drop-shadow-[2px_1px_10px_rgba(0,0,0,0.07)] flex flex-[1_0_0] flex-col gap-6 items-start min-w-px p-8 relative rounded-[20px]" data-node-id="1:6384" data-name="card-base">
          <div className="content-stretch flex flex-col gap-5 items-start relative shrink-0 w-full" data-node-id="1:6385" data-name="card-header">
            <div className="content-stretch flex gap-2.5 items-start relative shrink-0 w-full" data-node-id="37:550">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="37:553">
                <p className="font-['Instrument_Sans:Bold'] font-bold leading-[28px] relative shrink-0 text-pp-palette-primary-800 text-3xl w-full" data-node-id="1:6388">
                  Pega Plantão Pro
                </p>
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-tight relative shrink-0 text-pp-palette-primary text-base w-full" data-node-id="10:474">
                  a partir de
                </p>
              </div>
              <div className="bg-[#1678dc] content-stretch flex items-start px-2.5 py-1 relative rounded-full shrink-0" data-node-id="1:6386" data-name="badge">
                <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal leading-tight relative shrink-0 text-base text-white whitespace-nowrap" data-node-id="1:6387">
                  Ideal para começar
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-2.5 items-start relative shrink-0 w-full" data-node-id="37:549">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-95" data-node-id="10:473">
                <p className="[word-break:break-word] font-['Instrument_Sans:Bold'] font-bold leading-[0] relative shrink-0 text-pp-palette-primary text-[0px] whitespace-nowrap" data-node-id="1:6390">
                  <span className="leading-[34px] text-[40px]">
                    {teamSize === "100+" ? monthlyPrices[teamSize] : `R$ ${monthlyPrices[teamSize]}`}
                  </span>
                  {teamSize !== "100+" && (
                    <span className="font-['Instrument_Sans:Regular'] font-normal leading-[34px] text-[40px]">/mês</span>
                  )}
                </p>
              </div>
              <div className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Medium'] font-medium h-11 leading-[0] min-w-px relative text-pp-palette-primary" data-node-id="37:551">
                <p className="mb-0 text-medium">
                  <span className="font-['Instrument_Sans:Bold'] font-bold leading-[22px]">Sua operação 100% funcional:</span>
                  <span className="font-['Instrument_Sans:Regular'] font-normal leading-[22px]">{` `}</span>
                  <span className="font-['Instrument_Sans:Regular'] font-normal leading-[22px]">{`escolhendo o `}</span>
                  <span className="font-['Instrument_Sans:Bold'] font-bold leading-[22px]">Pro</span>
                  <span className="font-['Instrument_Sans:Regular'] font-normal leading-[22px]">{` você resolve seu dia a dia de ponta a ponta.`}</span>
                </p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[22px] text-medium">Menos complexidade, máxima eficiência.</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-6 items-start relative shrink-0 w-full" data-node-id="20:1649">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-4 items-start min-w-px relative" data-node-id="1:6391" data-name="features">
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6392" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[0] relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6394">
                  <p className="leading-[16px] mb-0">Gestão de escalas e profissionais</p>
                  <p className="leading-[16px]">via web, aplicativo Android e iOS</p>
                </div>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6395" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6397">
                  Mais de 40 relatórios
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0 w-full" data-node-id="1:6398" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[16px] min-w-px relative text-pp-palette-gray-700 text-sm" data-node-id="1:6400">
                  Registro de Entrada e Saída pelo aplicativo com Geolocalização
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6401" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6403">
                  Modelo de escala aprimorado
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-4 items-start min-w-px relative" data-node-id="20:1622" data-name="features">
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="20:1626" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[0] relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="20:1628">
                  <p className="leading-[16px] mb-0">Permissões avançadas para</p>
                  <p className="leading-[16px]">Gestores e Coordenadores</p>
                </div>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="20:1623" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="20:1625">
                  Busca personalizada
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0 w-full" data-node-id="20:1629" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[16px] min-w-px relative text-pp-palette-gray-700 text-sm" data-node-id="20:1631">
                  Configurações avançadas de valores dos plantões
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="20:1632" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="20:1634">
                  Suporte humano via e-mail e chat
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-4 items-start min-w-px relative" data-node-id="37:557" data-name="features">
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="37:558" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[0] relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="37:560">
                  <p className="leading-[16px] mb-0">Gestão de escalas e profissionais</p>
                  <p className="leading-[16px]">via web, aplicativo Android e iOS</p>
                </div>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="37:561" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="37:563">
                  Mais de 40 relatórios
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0 w-full" data-node-id="37:564" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[16px] min-w-px relative text-pp-palette-gray-700 text-sm" data-node-id="37:566">
                  Registro de Entrada e Saída pelo aplicativo
                </p>
              </div>
              <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="37:567" data-name="Frame">
                <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
                <p className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="37:569">
                  Modelo de escala aprimorado
                </p>
              </div>
            </div>
          </div>
          <a className="border border-[#1678dc] border-solid bg-primary-50 hover:bg-primary-100 content-stretch flex items-start justify-center px-6 py-4 relative rounded-full shrink-0 w-full" data-node-id="1:6404" data-name="cta">
            <p className="[word-break:break-word] font-['Instrument_Sans:Bold'] font-bold leading-tight relative shrink-0 text-pp-palette-primary text-lg whitespace-nowrap" data-node-id="1:6405">
              Começar com o Pro
            </p>
          </a>
        </div>
      </div>
      <p className="mt-[60px] [word-break:break-word] font-['Instrument_Sans:Regular'] font-normal text-pp-palette-primary-900 text-center" data-node-id="37:547">
        <span className="leading-tight text-2xl">Turbine sua gestão e</span>
        <span className="font-['Instrument_Sans:Bold'] font-bold leading-tight text-2xl">{` adicione módulos personalizados`}</span>
        <span className="leading-tight text-2xl">{` conforme a necessidade da sua empresa.`}</span>
      </p>
      <div className="mt-[34px] flex flex-wrap items-center justify-center gap-7.5" data-node-id="37:517">
        <div className="bg-[rgba(255,255,255,0.85)] content-stretch drop-shadow-[2px_1px_10px_rgba(0,0,0,0.07)] flex flex-col gap-6 h-[509px] items-start p-8 relative rounded-[20px] shrink-0 w-[383.333px]" data-node-id="1:6406" data-name="card-financeiro">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-3 items-start min-h-px relative w-full" data-node-id="1:6407" data-name="card-header">
            <div className="bg-[#f3f3f3] content-stretch flex items-start px-2.5 py-1 relative rounded-full shrink-0" data-node-id="1:6408" data-name="badge">
              <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-base whitespace-nowrap" data-node-id="1:6409">
                Gestão Financeira Completa
              </p>
            </div>
            <div className="relative shrink-0 size-7.5" data-node-id="1:6410" data-name="icon">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-7.5 top-1/2" data-node-id="1:6411" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={financeModuleIcon} />
              </div>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Bold'] font-bold leading-[0] relative shrink-0 text-pp-palette-tertiary-600 text-2xl whitespace-nowrap" data-node-id="1:6413">
              <p className="leading-[28px] mb-0">Módulo</p>
              <p className="leading-[28px]">Financeiro Avançado</p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] min-w-full relative shrink-0 text-pp-palette-tertiary-600 text-base w-[min-content]" data-node-id="1:6414">
              <p className="leading-[20px] mb-0">Zero dor de cabeça no fechamento</p>
              <p className="leading-[20px]">da folha e repasses</p>
            </div>
            <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6415" data-name="Frame">
              <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
              <p className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6417">
                Tudo do plano Pro
              </p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-pp-palette-secondary text-sm w-[min-content]" data-node-id="1:6418">
              <p className="leading-tight mb-0">+ Automação de remessas bancárias (CNAB 240)</p>
              <p className="leading-tight mb-0">+ Controle de pagamentos de plantões</p>
              <p className="leading-tight mb-0">+ Controle de lançamentos avulsos</p>
              <p className="leading-tight mb-0">+ Gestão de Bonificações</p>
              <p className="leading-tight">+ Gestão de Produtividade</p>
              <p className="leading-tight">+ Valor Bruto</p>
            </div>
          </div>
          <a className="bg-[#d18e00] content-stretch flex items-start justify-center px-6 py-4 relative rounded-full shrink-0 w-full" data-node-id="1:6419" data-name="cta">
            <div className="[word-break:break-word] content-stretch flex flex-col items-center relative shrink-0 text-white whitespace-nowrap" data-node-id="40:603">
              <p className="font-['Roboto:Regular'] font-normal opacity-66 relative shrink-0 text-base text-center leading-tight" data-node-id="40:601">
                Começar com
              </p>
              <p className="font-['Instrument_Sans:Bold'] font-bold relative shrink-0 text-lg leading-tight" data-node-id="1:6420">
                Pro + Financeiro
              </p>
            </div>
          </a>
        </div>
        <div className="bg-[rgba(255,255,255,0.85)] content-stretch drop-shadow-[2px_1px_10px_rgba(0,0,0,0.07)] flex flex-col gap-6 h-[509px] items-start p-8 relative rounded-[20px] shrink-0 w-[383.333px]" data-node-id="1:6421" data-name="card-credenciamento">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-3 items-start min-h-px relative w-full" data-node-id="1:6422" data-name="card-header">
            <div className="bg-[#f3f3f3] content-stretch flex items-start px-2.5 py-1 relative rounded-full shrink-0" data-node-id="1:6423" data-name="badge">
              <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal leading-tight relative shrink-0 text-pp-palette-gray-700 text-base whitespace-nowrap" data-node-id="1:6424">
                Compliance e Contratos
              </p>
            </div>
            <div className="relative shrink-0 size-7.5" data-node-id="1:6425" data-name="icon">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-7.5 top-1/2" data-node-id="1:6426" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={credentialingModuleIcon} />
              </div>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Bold'] font-bold leading-tight relative shrink-0 text-pp-palette-primary text-2xl whitespace-nowrap" data-node-id="1:6428">
              <p className="leading-[28px] mb-0">Módulo</p>
              <p className="leading-[28px]">Credenciamento</p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-tight min-w-full relative shrink-0 text-pp-palette-primary text-base w-[min-content]" data-node-id="1:6429">
              <p className="leading-[20px] mb-0">Segurança jurídica e integração ágil</p>
              <p className="leading-[20px]">de profissionais</p>
            </div>
            <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6430" data-name="Frame">
              <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
              <p className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6432">
                Tudo do plano Pro
              </p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight min-w-full relative shrink-0 text-pp-palette-secondary text-sm w-[min-content]" data-node-id="1:6433">
              <p className="leading-tight mb-0">+ Envio de documentos pelo app do profissional</p>
              <p className="leading-tight mb-0">+ Esteira de aprovação</p>
              <p className="leading-tight mb-0">+ Integração com CFM para validação</p>
              <p className="leading-tight mb-0">+ Controle de vencimento com bloqueio de escala</p>
              <p className="leading-tight">+ Geração de contratos</p>
            </div>
          </div>
          <a className="bg-[#1678dc] content-stretch flex items-start justify-center px-6 py-4 relative rounded-full shrink-0 w-full" data-node-id="1:6434" data-name="cta">
            <div className="[word-break:break-word] content-stretch flex flex-col items-center relative shrink-0 text-white whitespace-nowrap" data-node-id="40:606">
              <p className="font-['Roboto:Regular'] font-normal opacity-66 relative shrink-0 text-base text-center leading-tight" data-node-id="40:607">
                Começar com
              </p>
              <p className="font-['Instrument_Sans:Bold'] font-bold relative shrink-0 text-lg leading-tight" data-node-id="40:608">
                Pro + Credenciamento
              </p>
            </div>
          </a>
        </div>
        <div className="bg-[rgba(255,255,255,0.85)] content-stretch drop-shadow-[2px_1px_10px_rgba(0,0,0,0.07)] flex flex-col gap-6 h-[509px] items-start p-8 relative rounded-[20px] shrink-0 w-[383.333px]" data-node-id="1:6436" data-name="card-checkin">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-3 items-start min-h-px relative w-full" data-node-id="1:6437" data-name="card-header">
            <div className="bg-[#f3f3f3] content-stretch flex items-start px-2.5 py-1 relative rounded-full shrink-0" data-node-id="1:6438" data-name="badge">
              <p className="[word-break:break-word] font-['Roboto:Regular'] font-normal relative shrink-0 text-pp-palette-gray-700 text-base whitespace-nowrap leading-tight" data-node-id="1:6439">
                Auditoria e Checkin/Checkout
              </p>
            </div>
            <div className="relative shrink-0 size-7.5" data-node-id="1:6440" data-name="icon">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-7.5 top-1/2" data-node-id="1:6441" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={checkinModuleIcon} />
              </div>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Bold'] font-bold leading-tight relative shrink-0 text-pp-palette-primary-900 text-2xl whitespace-nowrap" data-node-id="1:6443">
              <p className="leading-[28px] mb-0">Módulo</p>
              <p className="leading-[28px] mb-0">Registro de Entrada e Saída</p>
              <p className="leading-[28px]">Avançado</p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-tight min-w-full relative shrink-0 text-pp-palette-primary-900 text-base w-[min-content]" data-node-id="1:6444">
              <p className="leading-[20px] mb-0">Adeus às fraudes de ponto com</p>
              <p className="leading-[20px]">biometria facial e Liveness</p>
            </div>
            <div className="content-stretch flex gap-3 items-center relative shrink-0" data-node-id="1:6445" data-name="Frame">
              <Checkbox className="block cursor-pointer relative shrink-0 size-5" state />
              <p className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-tight relative shrink-0 text-pp-palette-gray-700 text-sm whitespace-nowrap" data-node-id="1:6447">
                Tudo do plano Pro
              </p>
            </div>
            <div className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-tight min-w-full relative shrink-0 text-pp-palette-secondary text-sm w-[min-content]" data-node-id="1:6448">
              <p className="leading-tight mb-0">+ Presença real da equipe médica</p>
              <p className="leading-tight mb-0">+ Checkin/checkout Facial pelo aplicativo</p>
              <p className="leading-tight mb-0">(ou) Facial pelo dispositivo instalado na unidade</p>
              <p className="leading-tight mb-0">+ Prova de vida anti-fraude</p>
              <p className="leading-tight">+ Relatórios auditáveis em tempo real</p>
            </div>
          </div>
          <a className="bg-[#041326] content-stretch flex items-start justify-center px-6 py-4 relative rounded-full shrink-0 w-full" data-node-id="1:6449" data-name="cta">
            <div className="[word-break:break-word] content-stretch flex flex-col items-center relative shrink-0 text-white whitespace-nowrap" data-node-id="40:610">
              <p className="font-['Roboto:Regular'] font-normal opacity-66 relative shrink-0 text-base text-center leading-tight" data-node-id="40:611">
                Começar com
              </p>
              <p className="font-['Instrument_Sans:Bold'] font-bold relative shrink-0 text-lg leading-tight" data-node-id="40:612">
                Pro + Entrada e Saída
              </p>
            </div>
          </a>
        </div>
      </div>
      <p className="mt-[40px] [word-break:break-word] font-['Roboto:Regular'] font-normal text-pp-palette-gray-700 text-center" data-node-id="40:599">
        <span className="leading-tight text-base">{`Para adicionar mais de um módulo personalizado ao Pega Plantão Pro, `}</span>
        <span className="font-['Roboto:Bold'] font-bold leading-tight text-pp-palette-primary text-base">{`selecione aqui `}</span>
        <span className="leading-tight text-base">a opção desejada.</span>
      </p>
    </div>
  );
}
