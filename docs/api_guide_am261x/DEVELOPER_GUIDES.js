var DEVELOPER_GUIDES =
[
    [ "Installing SDK at non-default location", "INSTALL_NON_DEFAULT.html", [
      [ "Introduction", "INSTALL_NON_DEFAULT.html#autotoc_md625", null ],
      [ "SDK Installation", "INSTALL_NON_DEFAULT.html#autotoc_md626", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md627", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md628", null ]
      ] ],
      [ "SysConfig Installation", "INSTALL_NON_DEFAULT.html#autotoc_md629", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md630", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md631", null ]
      ] ],
      [ "TI CLANG Compiler Toolchain Installation", "INSTALL_NON_DEFAULT.html#autotoc_md632", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md633", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md634", null ]
      ] ],
      [ "CCS Installation", "INSTALL_NON_DEFAULT.html#autotoc_md635", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md636", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md637", null ]
      ] ],
      [ "Other Tools", "INSTALL_NON_DEFAULT.html#autotoc_md638", null ]
    ] ],
    [ "Understanding inter-processor communication (IPC)", "IPC_GUIDE.html", [
      [ "Introduction", "IPC_GUIDE.html#autotoc_md607", null ],
      [ "Additional References", "IPC_GUIDE.html#autotoc_md608", null ],
      [ "IPC SW Architecture", "IPC_GUIDE.html#autotoc_md609", [
        [ "IPC Notify and IPC RP Message", "IPC_GUIDE.html#autotoc_md610", null ],
        [ "Important usage points", "IPC_GUIDE.html#autotoc_md611", null ],
        [ "IPC design pattern", "IPC_GUIDE.html#autotoc_md612", null ],
        [ "SafeIPC Design", "IPC_GUIDE.html#autotoc_md613", null ]
      ] ],
      [ "Enabling IPC in applications", "IPC_GUIDE.html#autotoc_md614", [
        [ "Enable IPC in SysConfig", "IPC_GUIDE.html#autotoc_md615", null ],
        [ "Update linker command file", "IPC_GUIDE.html#autotoc_md616", null ],
        [ "Update MMU/MPU for the CPU", "IPC_GUIDE.html#autotoc_md617", null ],
        [ "Sync with CPUs", "IPC_GUIDE.html#autotoc_md618", null ],
        [ "Start using the APIs", "IPC_GUIDE.html#autotoc_md619", null ]
      ] ]
    ] ],
    [ "Using MCU+ SDK Low Level Drivers (LLD's)", "LLD_GUIDE.html", [
      [ "Introduction", "LLD_GUIDE.html#autotoc_md620", null ],
      [ "LLD SW Architecture", "LLD_GUIDE.html#autotoc_md621", null ],
      [ "SysCfg Support", "LLD_GUIDE.html#autotoc_md622", null ],
      [ "Steps to use LLD Drivers in Application", "LLD_GUIDE.html#autotoc_md623", null ],
      [ "Additional References", "LLD_GUIDE.html#autotoc_md624", null ]
    ] ],
    [ "Understanding the bootflow and bootloaders", "BOOTFLOW_GUIDE.html", "BOOTFLOW_GUIDE" ],
    [ "Understanding Multicore ELF image format", "MCELF_LANDING.html", [
      [ "Introduction", "MCELF_LANDING.html#autotoc_md791", null ],
      [ "RPRC vs MCELF", "MCELF_LANDING.html#autotoc_md792", null ],
      [ "Generation of MCELF images", "MCELF_LANDING.html#autotoc_md793", null ],
      [ "Booting MCELF images", "MCELF_LANDING.html#autotoc_md794", null ],
      [ "Limitations", "MCELF_LANDING.html#autotoc_md795", null ]
    ] ],
    [ "Using SDK with CCS Projects", "CCS_PROJECTS_PAGE.html", [
      [ "Introduction", "CCS_PROJECTS_PAGE.html#autotoc_md556", null ],
      [ "CCS Projectspec and CCS Projects", "CCS_PROJECTS_PAGE.html#autotoc_md557", null ],
      [ "Import a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md558", null ],
      [ "Browse a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md559", null ],
      [ "Build a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md560", null ],
      [ "Build System Projects in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md561", null ],
      [ "1 Click Debug with CCS Projects", "CCS_PROJECTS_PAGE.html#CCS_PROJECTS_1CLICK_DEBUG", null ],
      [ "Delete a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md562", null ]
    ] ],
    [ "Using SDK with IAR Embedded Workbench Projects", "IAR_PROJECTS_PAGE.html", [
      [ "Introduction", "IAR_PROJECTS_PAGE.html#autotoc_md563", null ],
      [ "Setup IAR EW IDE", "IAR_PROJECTS_PAGE.html#autotoc_md564", null ],
      [ "IAR Projects Files", "IAR_PROJECTS_PAGE.html#autotoc_md565", null ],
      [ "Configure SDK path to IDE", "IAR_PROJECTS_PAGE.html#autotoc_md566", null ],
      [ "Import a Workspace in IAR EW", "IAR_PROJECTS_PAGE.html#autotoc_md567", null ],
      [ "Build a Project in IAR Embedded Workbench", "IAR_PROJECTS_PAGE.html#autotoc_md568", null ],
      [ "Build System Projects in IAR Embedded Workbench [Not Supported]", "IAR_PROJECTS_PAGE.html#autotoc_md569", null ],
      [ "Load and Run Executables Built with IAR Projects", "IAR_PROJECTS_PAGE.html#autotoc_md570", null ]
    ] ],
    [ "PSRAM at 133 MHz in Mode 2", "PSRAM_133MHZ_MODE2_GUIDE.html", [
      [ "Overview", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md839", null ],
      [ "Prerequisites: Core PLL at 2000 MHz", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md841", null ],
      [ "Step 1 — SBL: Exclude the SysCfg PLL config and let the bootloader default run", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md843", [
        [ "1a — SysCfg: mark the file excluded from build", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md844", null ],
        [ "1b — Makefile: remove the source file and update SYSCFG_GEN_FILES", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md845", null ],
        [ "Why this works", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md846", null ]
      ] ],
      [ "Step 2 — SBL and Application: Override the OSPI input clock frequency in SysCfg", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md848", null ],
      [ "Important: Flash is also capped at 133 MHz", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md850", null ],
      [ "Step 3 — Every downstream application that uses OSPI", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md852", null ],
      [ "Reference Example", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md854", null ],
      [ "Summary Checklist", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md856", null ]
    ] ],
    [ "Using ISSI PSRAM with MCU+ SDK on AM261x", "ISSI_PSRAM_GUIDE.html", [
      [ "Overview", "ISSI_PSRAM_GUIDE.html#autotoc_md857", null ],
      [ "Selecting the ISSI PSRAM in SysConfig", "ISSI_PSRAM_GUIDE.html#autotoc_md859", null ],
      [ "Resetting the PSRAM using a GPIO", "ISSI_PSRAM_GUIDE.html#autotoc_md861", null ],
      [ "Address translation", "ISSI_PSRAM_GUIDE.html#autotoc_md863", null ]
    ] ],
    [ "Using SDK with Makefiles", "MAKEFILE_BUILD_PAGE.html", [
      [ "Introduction", "MAKEFILE_BUILD_PAGE.html#autotoc_md571", null ],
      [ "Enabling \"make\" in Windows", "MAKEFILE_BUILD_PAGE.html#autotoc_md572", null ],
      [ "Building Libraries with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md573", [
        [ "Selecting Compiler Toolchain", "MAKEFILE_BUILD_PAGE.html#autotoc_md574", null ]
      ] ],
      [ "Building examples with makefiles", "MAKEFILE_BUILD_PAGE.html#MAKEFILE_EXAMPLE_BUILD", null ],
      [ "Building System Examples with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md575", null ],
      [ "Building the Whole SDK with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md576", null ],
      [ "Load and Run Executables Built with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md577", null ],
      [ "Tips and Tricks when working with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md578", null ]
    ] ],
    [ "Using SDK with Real-time Object View (ROV)", "ROV_INTRO_PAGE.html", [
      [ "Introduction", "ROV_INTRO_PAGE.html#autotoc_md656", null ],
      [ "Features Supported", "ROV_INTRO_PAGE.html#autotoc_md657", null ],
      [ "Features NOT Supported", "ROV_INTRO_PAGE.html#autotoc_md658", null ],
      [ "Using ROV with SDK examples", "ROV_INTRO_PAGE.html#autotoc_md659", null ],
      [ "Enabling ROV in your project", "ROV_INTRO_PAGE.html#autotoc_md660", null ],
      [ "Enabling ROV with makefile", "ROV_INTRO_PAGE.html#autotoc_md661", null ],
      [ "Important Usage Guidelines", "ROV_INTRO_PAGE.html#autotoc_md662", null ]
    ] ],
    [ "Enabling Secure Boot", "SECURE_BOOT.html", [
      [ "Secure Devices and Secure Boot: An Introduction", "SECURE_BOOT.html#autotoc_md579", null ],
      [ "Secure Boot Process", "SECURE_BOOT.html#autotoc_md580", null ],
      [ "Keyring Support", "SECURE_BOOT.html#autotoc_md581", null ],
      [ "Secure Boot Support in SDK", "SECURE_BOOT.html#autotoc_md582", [
        [ "Device configuration file", "SECURE_BOOT.html#autotoc_md583", null ],
        [ "Signing tool", "SECURE_BOOT.html#autotoc_md584", null ],
        [ "Generating Secure Boot Image", "SECURE_BOOT.html#autotoc_md585", [
          [ "HSMRt Image Generation", "SECURE_BOOT.html#autotoc_md586", null ],
          [ "SBL Image Generation", "SECURE_BOOT.html#SBL_SECURE_IMAGE", null ],
          [ "Secure application image Generation", "SECURE_BOOT.html#APPLICATION_SECURE_IMAGE", [
            [ "RSASSA-PSS Support", "SECURE_BOOT.html#autotoc_md587", null ],
            [ "Auxiliary Keys Support", "SECURE_BOOT.html#autotoc_md588", null ]
          ] ]
        ] ],
        [ "Encryption support for application images", "SECURE_BOOT.html#autotoc_md589", [
          [ "Encryption support for application images using auxiliary keys", "SECURE_BOOT.html#autotoc_md590", null ]
        ] ]
      ] ],
      [ "Limitations in Secure Boot", "SECURE_BOOT.html#autotoc_md591", null ]
    ] ],
    [ "Achieving Fast Secure Boot and Boot time calculator", "FAST_SECURE_BOOT.html", [
      [ "Achieving Fast Secure Boot", "FAST_SECURE_BOOT.html#autotoc_md592", [
        [ "Introduction", "FAST_SECURE_BOOT.html#autotoc_md593", null ],
        [ "Steps to build, flash, load and run secure applications", "FAST_SECURE_BOOT.html#autotoc_md594", null ]
      ] ],
      [ "Component wise secure boot time measurement", "FAST_SECURE_BOOT.html#autotoc_md595", null ],
      [ "Boot time calculator", "FAST_SECURE_BOOT.html#autotoc_md596", null ]
    ] ],
    [ "Using SDK with SysConfig", "SYSCONFIG_INTRO_PAGE.html", [
      [ "Introduction", "SYSCONFIG_INTRO_PAGE.html#autotoc_md597", [
        [ "SysConfig Features used in the SDK", "SYSCONFIG_INTRO_PAGE.html#autotoc_md598", null ]
      ] ],
      [ "Opening SysConfig GUI from CCS", "SYSCONFIG_INTRO_PAGE.html#autotoc_md599", null ],
      [ "Opening SysConfig GUI from command line and makefiles", "SYSCONFIG_INTRO_PAGE.html#autotoc_md600", null ],
      [ "Using the SysConfig GUI", "SYSCONFIG_INTRO_PAGE.html#autotoc_md601", null ],
      [ "Generating Files using SysConfig", "SYSCONFIG_INTRO_PAGE.html#autotoc_md602", null ],
      [ "Understanding Generated Files", "SYSCONFIG_INTRO_PAGE.html#autotoc_md603", null ],
      [ "Tips and Tricks for SysConfig", "SYSCONFIG_INTRO_PAGE.html#autotoc_md604", null ]
    ] ],
    [ "Using SDK with TI Resource Explorer", "TIREX_INTRO_PAGE.html", [
      [ "Introduction", "TIREX_INTRO_PAGE.html#autotoc_md605", null ],
      [ "Using TI Resource Explorer from Browser", "TIREX_INTRO_PAGE.html#TIREX_BROWSER_USAGE", null ],
      [ "Using TI Resource Explorer from Desktop CCS", "TIREX_INTRO_PAGE.html#autotoc_md606", null ]
    ] ],
    [ "Adding Support For a Custom Flash Device", "CUSTOM_FLASH_SUPPORT_GUIDE.html", [
      [ "Introduction", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md697", [
        [ "Serial Flash Discoverable Parameters (SFDP)", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md698", null ]
      ] ],
      [ "Summary of steps needed to enable a new flash device", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md699", null ],
      [ "Step 1: Building the OSPI Flash Diagnostic example", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md700", null ],
      [ "Step 2: Configuring the flash via SysConfig", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md701", [
        [ "Selecting a Supported Flash on AM261x (LaunchPad)", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md702", null ],
        [ "Custom Flash Configuration", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md703", null ],
        [ "Case 1: Flash Supports SFDP", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md704", null ],
        [ "Case 2: Flash Doesn't Support SFDP", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md705", null ],
        [ "Case 3 (Rare Scenario): Flash Supports SFDP, but Protocol Configuration is Custom", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md706", null ]
      ] ],
      [ "Obtaining flash details from the SFDP table OR datasheet", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md707", null ],
      [ "Miscellaneous Debugging Tips and Tricks", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md708", null ]
    ] ],
    [ "Using MCU+SDK with CCS Cloud", "CCS_CLOUD_INTRO_PAGE.html", [
      [ "Introduction", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md663", null ],
      [ "Importing an example project to CCS Cloud", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md664", null ],
      [ "Building an example project", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md665", null ],
      [ "Running an example on the EVM/LaunchPad connected to the PC", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md667", null ],
      [ "Debugging the example", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md668", null ],
      [ "Example Logs", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md669", null ]
    ] ],
    [ "Enabling Real Time Debug", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html", [
      [ "Introduction", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md670", null ],
      [ "Confirm CCS Features", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md671", null ],
      [ "Create Target Configuration File", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md672", null ],
      [ "Add Serial Command Monitor Software", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md673", null ],
      [ "Launch Real Time Debug", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md674", null ]
    ] ],
    [ "Performance Optimizations Guide", "PERFORMANCE_OPTIMIZATIONS_GUIDE.html", "PERFORMANCE_OPTIMIZATIONS_GUIDE" ],
    [ "Interrupt Priority Mask based Critical Sections for R5F", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html", [
      [ "Introduction", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md639", null ],
      [ "FreeRTOS Use Case", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md640", [
        [ "Enabling Interrupt Priority Mask Based Critical Sections", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md641", null ],
        [ "Entering and Exiting Critical Sections (FreeRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md642", [
          [ "Nested Critical Sections (FreeRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md643", null ],
          [ "Pseudocode Example (Task Context)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md644", null ],
          [ "Pseudocode Example (ISR Context, with nested interrupts enabled)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md645", null ]
        ] ]
      ] ],
      [ "NoRTOS Use Case", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md646", [
        [ "Entering and Exiting Critical Sections (NoRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md647", [
          [ "Pseudocode Example", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md648", null ]
        ] ]
      ] ],
      [ "Example Case Study: Deep Nested Critical Sections", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md649", [
        [ "Scenario Overview", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md650", [
          [ "Additional Notes on Interrupt Triggering and Execution Order", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md651", null ]
        ] ],
        [ "Step-by-Step Execution", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md652", null ],
        [ "Execution Flow", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md653", null ],
        [ "Pseudocode", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md654", null ],
        [ "Key Observations", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md655", null ]
      ] ]
    ] ],
    [ "Enabling AM26x EVM Configuration Support in SysConfig", "EVM_SYSCONFIG_GUIDE.html", [
      [ "Introduction", "EVM_SYSCONFIG_GUIDE.html#autotoc_md525", [
        [ "EVM Features Enabled by SysConfig", "EVM_SYSCONFIG_GUIDE.html#autotoc_md526", null ]
      ] ],
      [ "Enabling EVM Support in SysConfig - Standalone", "EVM_SYSCONFIG_GUIDE.html#autotoc_md527", [
        [ "Configuring on-board Peripheral Hardware", "EVM_SYSCONFIG_GUIDE.html#autotoc_md528", null ],
        [ "Enabling External Header Signals", "EVM_SYSCONFIG_GUIDE.html#autotoc_md529", null ],
        [ "Enabling Header Signals via PinMux", "EVM_SYSCONFIG_GUIDE.html#autotoc_md530", null ]
      ] ],
      [ "Non-Configurable Interfaces", "EVM_SYSCONFIG_GUIDE.html#autotoc_md531", null ],
      [ "SDK Example", "EVM_SYSCONFIG_GUIDE.html#autotoc_md532", null ]
    ] ],
    [ "Enabling XIP or eXecute In Place", "BOOTFLOW_XIP.html", [
      [ "Introduction", "BOOTFLOW_XIP.html#autotoc_md544", null ],
      [ "Additional References", "BOOTFLOW_XIP.html#autotoc_md545", null ],
      [ "Pre-requisites", "BOOTFLOW_XIP.html#autotoc_md546", null ],
      [ "Enable XIP for an application", "BOOTFLOW_XIP.html#autotoc_md547", [
        [ "Using linker.cmd", "BOOTFLOW_XIP.html#autotoc_md548", null ],
        [ "Using Memory Configurator", "BOOTFLOW_XIP.html#autotoc_md549", [
          [ "Moving .rodata and .text to flash", "BOOTFLOW_XIP.html#autotoc_md550", null ],
          [ "Moving cfg rodata to internal memory", "BOOTFLOW_XIP.html#autotoc_md551", null ],
          [ "Moving CIO to internal memory", "BOOTFLOW_XIP.html#autotoc_md552", null ]
        ] ]
      ] ],
      [ "Enabling secure XIP using OTFA", "BOOTFLOW_XIP.html#autotoc_md553", [
        [ "Steps enable security in XIP image,", "BOOTFLOW_XIP.html#autotoc_md554", null ]
      ] ],
      [ "Debugging XIP applications", "BOOTFLOW_XIP.html#autotoc_md555", null ]
    ] ],
    [ "Configuring OptiFlash various IP", "OPTIFLASH_CONFIGURE.html", [
      [ "Introduction", "OPTIFLASH_CONFIGURE.html#autotoc_md773", null ],
      [ "How to configure RL2?", "OPTIFLASH_CONFIGURE.html#autotoc_md774", null ],
      [ "How to configure FLC.", "OPTIFLASH_CONFIGURE.html#autotoc_md775", null ],
      [ "How to configure RAT.", "OPTIFLASH_CONFIGURE.html#autotoc_md776", null ]
    ] ],
    [ "Migrating examples from package to package in AM261X", "SOC_MIGRATION.html", [
      [ "Installing dependencies", "SOC_MIGRATION.html#autotoc_md680", null ],
      [ "Setup", "SOC_MIGRATION.html#autotoc_md681", null ],
      [ "Migrating examples to AM261x variant/package", "SOC_MIGRATION.html#autotoc_md682", [
        [ "Excluding examples from migration", "SOC_MIGRATION.html#autotoc_md683", null ]
      ] ]
    ] ],
    [ "Trigonometric Math Unit Guide", "TMU_GUIDE.html", [
      [ "Introduction", "TMU_GUIDE.html#autotoc_md684", null ],
      [ "Support for Trigonometric Operations", "TMU_GUIDE.html#autotoc_md685", [
        [ "SIN Operation", "TMU_GUIDE.html#autotoc_md686", null ],
        [ "COS Operation", "TMU_GUIDE.html#autotoc_md687", null ],
        [ "ATAN Operation", "TMU_GUIDE.html#autotoc_md688", null ],
        [ "IEXP Operation", "TMU_GUIDE.html#autotoc_md689", null ],
        [ "LOG Operation", "TMU_GUIDE.html#autotoc_md690", null ],
        [ "QUADF Operation", "TMU_GUIDE.html#autotoc_md691", null ]
      ] ],
      [ "Context Save and Restore", "TMU_GUIDE.html#autotoc_md692", null ],
      [ "Compiler Support", "TMU_GUIDE.html#autotoc_md693", null ],
      [ "Steps to use TMU APIs", "TMU_GUIDE.html#autotoc_md694", null ],
      [ "See Also", "TMU_GUIDE.html#autotoc_md695", null ]
    ] ],
    [ "How to A/B Swap? Working of bootseg IP", "bootseg_ip_working.html", [
      [ "Introduction", "bootseg_ip_working.html#autotoc_md783", null ],
      [ "How to make 1st Half as Active Region", "bootseg_ip_working.html#autotoc_md784", null ],
      [ "How to make 2nd Half as Active Region", "bootseg_ip_working.html#autotoc_md785", null ]
    ] ],
    [ "How to use Flash Operation Scheduler Hardware", "FLSOPSKD_IP.html", [
      [ "Introduction", "FLSOPSKD_IP.html#autotoc_md786", [
        [ "Why is FLSOPSKD Hardware Engine?", "FLSOPSKD_IP.html#autotoc_md787", null ],
        [ "What is FLSOPSKD Hardware Engine?", "FLSOPSKD_IP.html#autotoc_md788", null ]
      ] ],
      [ "Example Firmware", "FLSOPSKD_IP.html#autotoc_md789", null ],
      [ "Using FLSOPSKD in Application", "FLSOPSKD_IP.html#autotoc_md790", null ]
    ] ],
    [ "Enabling safety on external flash", "OPTIFLASH_ECCM.html", [
      [ "Introduction", "OPTIFLASH_ECCM.html#autotoc_md831", null ],
      [ "How to enable ECCM module", "OPTIFLASH_ECCM.html#autotoc_md832", [
        [ "Write a config file", "OPTIFLASH_ECCM.html#autotoc_md833", null ],
        [ "Using the config file", "OPTIFLASH_ECCM.html#autotoc_md834", null ]
      ] ],
      [ "Additional details", "OPTIFLASH_ECCM.html#autotoc_md835", [
        [ "ECCM Module", "OPTIFLASH_ECCM.html#autotoc_md836", null ],
        [ "Important considerations", "OPTIFLASH_ECCM.html#autotoc_md837", null ],
        [ "Seeing the change", "OPTIFLASH_ECCM.html#autotoc_md838", null ]
      ] ]
    ] ],
    [ "Optishare", "OPTIFLASH_OPTISHARE.html", [
      [ "Introduction", "OPTIFLASH_OPTISHARE.html#autotoc_md864", null ],
      [ "Optishare (Summary)", "OPTIFLASH_OPTISHARE.html#autotoc_md865", null ],
      [ "Problem Statement", "OPTIFLASH_OPTISHARE.html#autotoc_md866", null ],
      [ "OptiShare as a solution", "OPTIFLASH_OPTISHARE.html#autotoc_md867", [
        [ "Implementation", "OPTIFLASH_OPTISHARE.html#autotoc_md868", [
          [ "Compile time", "OPTIFLASH_OPTISHARE.html#autotoc_md869", [
            [ "To enable optishare in SDK example:", "OPTIFLASH_OPTISHARE.html#autotoc_md870", null ],
            [ "To enable optishare in CCS", "OPTIFLASH_OPTISHARE.html#autotoc_md871", null ]
          ] ],
          [ "Runtime", "OPTIFLASH_OPTISHARE.html#autotoc_md872", null ]
        ] ]
      ] ],
      [ "How to Implement in a project", "OPTIFLASH_OPTISHARE.html#autotoc_md873", [
        [ "Build System Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md874", null ],
        [ "Memory Map Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md875", null ],
        [ "MPU settings", "OPTIFLASH_OPTISHARE.html#autotoc_md876", null ],
        [ "Shared Memory Specification File (mem_spec.json)", "OPTIFLASH_OPTISHARE.html#autotoc_md877", null ],
        [ "Code Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md878", null ]
      ] ],
      [ "Performance Of OptiShare", "OPTIFLASH_OPTISHARE.html#autotoc_md879", [
        [ "Building MulticoreELF Binaries with Optishare", "OPTIFLASH_OPTISHARE.html#autotoc_md880", null ]
      ] ],
      [ "Final Remark", "OPTIFLASH_OPTISHARE.html#autotoc_md881", null ]
    ] ],
    [ "Enabling Optishare In CCS", "OPTIFLASH_OPTISHARE_CCS.html", [
      [ "Introduction", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md882", null ],
      [ "Enabling Optishare", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md883", null ],
      [ "Building the Application", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md884", null ]
    ] ],
    [ "How to add compiler generated sections for instrumentation binaries?", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html", [
      [ "Introduction", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md777", [
        [ "Using Memory Configurator", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md778", null ],
        [ "Linker changes", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md779", null ]
      ] ]
    ] ],
    [ "Changes in linker/Memory Configurator for Smart Placement", "SMART_PLACEMENT_LINKER_CHANGE.html", [
      [ "Introduction", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md780", null ],
      [ "Linker changes", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md781", null ],
      [ "Memory Configurator Changes", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md782", null ]
    ] ]
];