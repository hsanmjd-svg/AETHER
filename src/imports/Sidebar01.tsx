import svgPaths from "./svg-n2vvr900si";

function IconGalleryVerticalEnd() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon / GalleryVerticalEnd">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / GalleryVerticalEnd">
          <path d={svgPaths.p2deac700} id="Vector" stroke="var(--stroke-0, #FAFAFA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function SidebarMediaAsset() {
  return (
    <div className="bg-neutral-900 box-border content-stretch flex gap-[8px] items-center justify-center p-[10px] relative rounded-[10px] shrink-0 size-[32px]" data-name="Sidebar / MediaAsset">
      <IconGalleryVerticalEnd />
    </div>
  );
}

function FlexVertical() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center leading-none min-h-px min-w-px relative shrink-0 text-nowrap text-white" data-name="Flex Vertical">
      <p className="[white-space-collapse:collapse] font-['Geist:SemiBold',sans-serif] font-semibold overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] w-full">Documentation</p>
      <p className="[white-space-collapse:collapse] font-['Geist:Regular',sans-serif] font-normal overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] w-full">v1.0.1</p>
    </div>
  );
}

function IconChevronsUpDown() {
  return (
    <div className="absolute left-0 size-[16px] top-0" data-name="Icon / ChevronsUpDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / ChevronsUpDown">
          <path d={svgPaths.p15233480} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function SidebarCollapseIcon() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-name="Sidebar / CollapseIcon">
      <IconChevronsUpDown />
    </div>
  );
}

function SidebarSidebarMenuButton() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <SidebarMediaAsset />
          <FlexVertical />
          <SidebarCollapseIcon />
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="basis-0 bg-white grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="Input">
      <div aria-hidden="true" className="absolute border border-neutral-200 border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] h-[36px] items-center px-[12px] py-[4px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-500 text-nowrap">Search</p>
        </div>
      </div>
    </div>
  );
}

function Flex() {
  return (
    <div className="relative shrink-0 w-full" data-name="Flex">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start px-[8px] py-0 relative w-full">
          <Input />
        </div>
      </div>
    </div>
  );
}

function SidebarHeader() {
  return (
    <div className="bg-neutral-800 relative shrink-0 w-full" data-name="SidebarHeader">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[8px] relative w-full">
          <SidebarSidebarMenuButton />
          <Flex />
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarGroupLabel() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarGroupLabel">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[32px] items-center justify-between px-[8px] py-0 relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px opacity-70 overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-nowrap text-white">Getting started</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuButton1() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Installation</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton1 />
    </div>
  );
}

function SidebarSidebarMenuButton2() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Project Structure</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton2 />
    </div>
  );
}

function SidebarMenu() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="SidebarMenu">
      <SidebarSidebarMenuItem />
      <SidebarSidebarMenuItem1 />
    </div>
  );
}

function SidebarSidebarGroup() {
  return (
    <div className="relative shrink-0 w-full" data-name="Sidebar / SidebarGroup">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[8px] relative w-full">
          <SidebarSidebarGroupLabel />
          <SidebarMenu />
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarGroupLabel1() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarGroupLabel">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[32px] items-center justify-between px-[8px] py-0 relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px opacity-70 overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-nowrap text-white">Building Your Application</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuButton3() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Routing</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton3 />
    </div>
  );
}

function SidebarSidebarMenuButton4() {
  return (
    <div className="bg-[#383838] h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Medium',sans-serif] font-medium grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Data Fetching</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton4 />
    </div>
  );
}

function SidebarSidebarMenuButton5() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Rendering</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton5 />
    </div>
  );
}

function SidebarSidebarMenuButton6() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Caching</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton6 />
    </div>
  );
}

function SidebarSidebarMenuButton7() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Styling</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton7 />
    </div>
  );
}

function SidebarSidebarMenuButton8() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Optimizing</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton8 />
    </div>
  );
}

function SidebarSidebarMenuButton9() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Configuring</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton9 />
    </div>
  );
}

function SidebarSidebarMenuButton10() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Testing</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton10 />
    </div>
  );
}

function SidebarSidebarMenuButton11() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Authentication</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton11 />
    </div>
  );
}

function SidebarSidebarMenuButton12() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Deploying</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton12 />
    </div>
  );
}

function SidebarSidebarMenuButton13() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Upgrading</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem12() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton13 />
    </div>
  );
}

function SidebarSidebarMenuButton14() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Examples</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem13() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton14 />
    </div>
  );
}

function SidebarMenu1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="SidebarMenu">
      <SidebarSidebarMenuItem2 />
      <SidebarSidebarMenuItem3 />
      <SidebarSidebarMenuItem4 />
      <SidebarSidebarMenuItem5 />
      <SidebarSidebarMenuItem6 />
      <SidebarSidebarMenuItem7 />
      <SidebarSidebarMenuItem8 />
      <SidebarSidebarMenuItem9 />
      <SidebarSidebarMenuItem10 />
      <SidebarSidebarMenuItem11 />
      <SidebarSidebarMenuItem12 />
      <SidebarSidebarMenuItem13 />
    </div>
  );
}

function SidebarSidebarGroup1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Sidebar / SidebarGroup">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[8px] relative w-full">
          <SidebarSidebarGroupLabel1 />
          <SidebarMenu1 />
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarGroupLabel2() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarGroupLabel">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[32px] items-center justify-between px-[8px] py-0 relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px opacity-70 overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-nowrap text-white">API Reference</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuButton15() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Components</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem14() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton15 />
    </div>
  );
}

function SidebarSidebarMenuButton16() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">File Conventions</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton16 />
    </div>
  );
}

function SidebarSidebarMenuButton17() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Functions</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton17 />
    </div>
  );
}

function SidebarSidebarMenuButton18() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">next.config.js Options</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem17() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton18 />
    </div>
  );
}

function SidebarSidebarMenuButton19() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">CLI</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem18() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton19 />
    </div>
  );
}

function SidebarSidebarMenuButton20() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-white">Edge Runtime</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem19() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton20 />
    </div>
  );
}

function SidebarMenu2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="SidebarMenu">
      <SidebarSidebarMenuItem14 />
      <SidebarSidebarMenuItem15 />
      <SidebarSidebarMenuItem16 />
      <SidebarSidebarMenuItem17 />
      <SidebarSidebarMenuItem18 />
      <SidebarSidebarMenuItem19 />
    </div>
  );
}

function SidebarSidebarGroup2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Sidebar / SidebarGroup">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[8px] relative w-full">
          <SidebarSidebarGroupLabel2 />
          <SidebarMenu2 />
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarGroupLabel3() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarGroupLabel">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[32px] items-center justify-between px-[8px] py-0 relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px opacity-70 overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-neutral-950 text-nowrap">Architecture</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuButton21() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-950 text-nowrap">Accessibility</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem20() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton21 />
    </div>
  );
}

function SidebarSidebarMenuButton22() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-950 text-nowrap">Fast Refresh</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem21() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton22 />
    </div>
  );
}

function SidebarSidebarMenuButton23() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-950 text-nowrap">Next.js Compiler</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem22() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton23 />
    </div>
  );
}

function SidebarSidebarMenuButton24() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-950 text-nowrap">Supported Browsers</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem23() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton24 />
    </div>
  );
}

function SidebarSidebarMenuButton25() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Sidebar / SidebarMenuButton">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Geist:Regular',sans-serif] font-normal grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-neutral-950 text-nowrap">Turbopack</p>
        </div>
      </div>
    </div>
  );
}

function SidebarSidebarMenuItem24() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Sidebar / SidebarMenuItem">
      <SidebarSidebarMenuButton25 />
    </div>
  );
}

function SidebarMenu3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="SidebarMenu">
      <SidebarSidebarMenuItem20 />
      <SidebarSidebarMenuItem21 />
      <SidebarSidebarMenuItem22 />
      <SidebarSidebarMenuItem23 />
      <SidebarSidebarMenuItem24 />
    </div>
  );
}

function SidebarSidebarGroup3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Sidebar / SidebarGroup">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[8px] relative w-full">
          <SidebarSidebarGroupLabel3 />
          <SidebarMenu3 />
        </div>
      </div>
    </div>
  );
}

function SidebarContent() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="SidebarContent">
      <SidebarSidebarGroup />
      <SidebarSidebarGroup1 />
      <SidebarSidebarGroup2 />
      <SidebarSidebarGroup3 />
    </div>
  );
}

export default function Sidebar() {
  return (
    <div className="bg-neutral-800 content-stretch flex flex-col items-start relative size-full" data-name="Sidebar 01.">
      <SidebarHeader />
      <SidebarContent />
    </div>
  );
}