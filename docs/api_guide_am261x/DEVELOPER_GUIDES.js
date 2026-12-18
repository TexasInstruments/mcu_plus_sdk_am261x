var DEVELOPER_GUIDES =
[
    [ "Installing SDK at non-default location", "INSTALL_NON_DEFAULT.html", [
      [ "Introduction", "INSTALL_NON_DEFAULT.html#autotoc_md574", null ],
      [ "SDK Installation", "INSTALL_NON_DEFAULT.html#autotoc_md575", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md576", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md577", null ]
      ] ],
      [ "SysConfig Installation", "INSTALL_NON_DEFAULT.html#autotoc_md578", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md579", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md580", null ]
      ] ],
      [ "TI CLANG Compiler Toolchain Installation", "INSTALL_NON_DEFAULT.html#autotoc_md581", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md582", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md583", null ]
      ] ],
      [ "CCS Installation", "INSTALL_NON_DEFAULT.html#autotoc_md584", [
        [ "Using Makefiles", "INSTALL_NON_DEFAULT.html#autotoc_md585", null ],
        [ "Using CCS Projects", "INSTALL_NON_DEFAULT.html#autotoc_md586", null ]
      ] ],
      [ "Other Tools", "INSTALL_NON_DEFAULT.html#autotoc_md587", null ]
    ] ],
    [ "Understanding inter-processor communication (IPC)", "IPC_GUIDE.html", [
      [ "Introduction", "IPC_GUIDE.html#autotoc_md556", null ],
      [ "Additional References", "IPC_GUIDE.html#autotoc_md557", null ],
      [ "IPC SW Architecture", "IPC_GUIDE.html#autotoc_md558", [
        [ "IPC Notify and IPC RP Message", "IPC_GUIDE.html#autotoc_md559", null ],
        [ "Important usage points", "IPC_GUIDE.html#autotoc_md560", null ],
        [ "IPC design pattern", "IPC_GUIDE.html#autotoc_md561", null ],
        [ "SafeIPC Design", "IPC_GUIDE.html#autotoc_md562", null ]
      ] ],
      [ "Enabling IPC in applications", "IPC_GUIDE.html#autotoc_md563", [
        [ "Enable IPC in SysConfig", "IPC_GUIDE.html#autotoc_md564", null ],
        [ "Update linker command file", "IPC_GUIDE.html#autotoc_md565", null ],
        [ "Update MMU/MPU for the CPU", "IPC_GUIDE.html#autotoc_md566", null ],
        [ "Sync with CPUs", "IPC_GUIDE.html#autotoc_md567", null ],
        [ "Start using the APIs", "IPC_GUIDE.html#autotoc_md568", null ]
      ] ]
    ] ],
    [ "Using MCU+ SDK Low Level Drivers (LLD's)", "LLD_GUIDE.html", [
      [ "Introduction", "LLD_GUIDE.html#autotoc_md569", null ],
      [ "LLD SW Architecture", "LLD_GUIDE.html#autotoc_md570", null ],
      [ "SysCfg Support", "LLD_GUIDE.html#autotoc_md571", null ],
      [ "Steps to use LLD Drivers in Application", "LLD_GUIDE.html#autotoc_md572", null ],
      [ "Additional References", "LLD_GUIDE.html#autotoc_md573", null ]
    ] ],
    [ "Understanding the bootflow and bootloaders", "BOOTFLOW_GUIDE.html", "BOOTFLOW_GUIDE" ],
    [ "Understanding Multicore ELF image format", "MCELF_LANDING.html", [
      [ "Introduction", "MCELF_LANDING.html#autotoc_md740", null ],
      [ "RPRC vs MCELF", "MCELF_LANDING.html#autotoc_md741", null ],
      [ "Generation of MCELF images", "MCELF_LANDING.html#autotoc_md742", null ],
      [ "Booting MCELF images", "MCELF_LANDING.html#autotoc_md743", null ],
      [ "Limitations", "MCELF_LANDING.html#autotoc_md744", null ]
    ] ],
    [ "Using SDK with CCS Projects", "CCS_PROJECTS_PAGE.html", [
      [ "Introduction", "CCS_PROJECTS_PAGE.html#autotoc_md505", null ],
      [ "CCS Projectspec and CCS Projects", "CCS_PROJECTS_PAGE.html#autotoc_md506", null ],
      [ "Import a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md507", null ],
      [ "Browse a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md508", null ],
      [ "Build a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md509", null ],
      [ "Build System Projects in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md510", null ],
      [ "1 Click Debug with CCS Projects", "CCS_PROJECTS_PAGE.html#CCS_PROJECTS_1CLICK_DEBUG", null ],
      [ "Delete a Project in CCS", "CCS_PROJECTS_PAGE.html#autotoc_md511", null ]
    ] ],
    [ "Using SDK with IAR Embedded Workbench Projects", "IAR_PROJECTS_PAGE.html", [
      [ "Introduction", "IAR_PROJECTS_PAGE.html#autotoc_md512", null ],
      [ "Setup IAR EW IDE", "IAR_PROJECTS_PAGE.html#autotoc_md513", null ],
      [ "IAR Projects Files", "IAR_PROJECTS_PAGE.html#autotoc_md514", null ],
      [ "Configure SDK path to IDE", "IAR_PROJECTS_PAGE.html#autotoc_md515", null ],
      [ "Import a Workspace in IAR EW", "IAR_PROJECTS_PAGE.html#autotoc_md516", null ],
      [ "Build a Project in IAR Embedded Workbench", "IAR_PROJECTS_PAGE.html#autotoc_md517", null ],
      [ "Build System Projects in IAR Embedded Workbench [Not Supported]", "IAR_PROJECTS_PAGE.html#autotoc_md518", null ],
      [ "Load and Run Executables Built with IAR Projects", "IAR_PROJECTS_PAGE.html#autotoc_md519", null ]
    ] ],
    [ "PSRAM at 133 MHz in Mode 2", "PSRAM_133MHZ_MODE2_GUIDE.html", [
      [ "Overview", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md788", null ],
      [ "Prerequisites: Core PLL at 2000 MHz", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md790", null ],
      [ "Step 1 — SBL: Exclude the SysCfg PLL config and let the bootloader default run", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md792", [
        [ "1a — SysCfg: mark the file excluded from build", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md793", null ],
        [ "1b — Makefile: remove the source file and update SYSCFG_GEN_FILES", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md794", null ],
        [ "Why this works", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md795", null ]
      ] ],
      [ "Step 2 — SBL and Application: Override the OSPI input clock frequency in SysCfg", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md797", null ],
      [ "Important: Flash is also capped at 133 MHz", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md799", null ],
      [ "Step 3 — Every downstream application that uses OSPI", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md801", null ],
      [ "Reference Example", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md803", null ],
      [ "Summary Checklist", "PSRAM_133MHZ_MODE2_GUIDE.html#autotoc_md805", null ]
    ] ],
    [ "Using ISSI PSRAM with MCU+ SDK on AM261x", "ISSI_PSRAM_GUIDE.html", [
      [ "Overview", "ISSI_PSRAM_GUIDE.html#autotoc_md806", null ],
      [ "Selecting the ISSI PSRAM in SysConfig", "ISSI_PSRAM_GUIDE.html#autotoc_md808", null ],
      [ "Resetting the PSRAM using a GPIO", "ISSI_PSRAM_GUIDE.html#autotoc_md810", null ],
      [ "Address translation", "ISSI_PSRAM_GUIDE.html#autotoc_md812", null ]
    ] ],
    [ "Using SDK with Makefiles", "MAKEFILE_BUILD_PAGE.html", [
      [ "Introduction", "MAKEFILE_BUILD_PAGE.html#autotoc_md520", null ],
      [ "Enabling \"make\" in Windows", "MAKEFILE_BUILD_PAGE.html#autotoc_md521", null ],
      [ "Building Libraries with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md522", [
        [ "Selecting Compiler Toolchain", "MAKEFILE_BUILD_PAGE.html#autotoc_md523", null ]
      ] ],
      [ "Building examples with makefiles", "MAKEFILE_BUILD_PAGE.html#MAKEFILE_EXAMPLE_BUILD", null ],
      [ "Building System Examples with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md524", null ],
      [ "Building the Whole SDK with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md525", null ],
      [ "Load and Run Executables Built with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md526", null ],
      [ "Tips and Tricks when working with Makefiles", "MAKEFILE_BUILD_PAGE.html#autotoc_md527", null ]
    ] ],
    [ "Using SDK with Real-time Object View (ROV)", "ROV_INTRO_PAGE.html", [
      [ "Introduction", "ROV_INTRO_PAGE.html#autotoc_md605", null ],
      [ "Features Supported", "ROV_INTRO_PAGE.html#autotoc_md606", null ],
      [ "Features NOT Supported", "ROV_INTRO_PAGE.html#autotoc_md607", null ],
      [ "Using ROV with SDK examples", "ROV_INTRO_PAGE.html#autotoc_md608", null ],
      [ "Enabling ROV in your project", "ROV_INTRO_PAGE.html#autotoc_md609", null ],
      [ "Enabling ROV with makefile", "ROV_INTRO_PAGE.html#autotoc_md610", null ],
      [ "Important Usage Guidelines", "ROV_INTRO_PAGE.html#autotoc_md611", null ]
    ] ],
    [ "Enabling Secure Boot", "SECURE_BOOT.html", [
      [ "Secure Devices and Secure Boot: An Introduction", "SECURE_BOOT.html#autotoc_md528", null ],
      [ "Secure Boot Process", "SECURE_BOOT.html#autotoc_md529", null ],
      [ "Keyring Support", "SECURE_BOOT.html#autotoc_md530", null ],
      [ "Secure Boot Support in SDK", "SECURE_BOOT.html#autotoc_md531", [
        [ "Device configuration file", "SECURE_BOOT.html#autotoc_md532", null ],
        [ "Signing tool", "SECURE_BOOT.html#autotoc_md533", null ],
        [ "Generating Secure Boot Image", "SECURE_BOOT.html#autotoc_md534", [
          [ "HSMRt Image Generation", "SECURE_BOOT.html#autotoc_md535", null ],
          [ "SBL Image Generation", "SECURE_BOOT.html#SBL_SECURE_IMAGE", null ],
          [ "Secure application image Generation", "SECURE_BOOT.html#APPLICATION_SECURE_IMAGE", [
            [ "RSASSA-PSS Support", "SECURE_BOOT.html#autotoc_md536", null ],
            [ "Auxiliary Keys Support", "SECURE_BOOT.html#autotoc_md537", null ]
          ] ]
        ] ],
        [ "Encryption support for application images", "SECURE_BOOT.html#autotoc_md538", [
          [ "Encryption support for application images using auxiliary keys", "SECURE_BOOT.html#autotoc_md539", null ]
        ] ]
      ] ],
      [ "Limitations in Secure Boot", "SECURE_BOOT.html#autotoc_md540", null ]
    ] ],
    [ "Achieving Fast Secure Boot and Boot time calculator", "FAST_SECURE_BOOT.html", [
      [ "Achieving Fast Secure Boot", "FAST_SECURE_BOOT.html#autotoc_md541", [
        [ "Introduction", "FAST_SECURE_BOOT.html#autotoc_md542", null ],
        [ "Steps to build, flash, load and run secure applications", "FAST_SECURE_BOOT.html#autotoc_md543", null ]
      ] ],
      [ "Component wise secure boot time measurement", "FAST_SECURE_BOOT.html#autotoc_md544", null ],
      [ "Boot time calculator", "FAST_SECURE_BOOT.html#autotoc_md545", null ]
    ] ],
    [ "Using SDK with SysConfig", "SYSCONFIG_INTRO_PAGE.html", [
      [ "Introduction", "SYSCONFIG_INTRO_PAGE.html#autotoc_md546", [
        [ "SysConfig Features used in the SDK", "SYSCONFIG_INTRO_PAGE.html#autotoc_md547", null ]
      ] ],
      [ "Opening SysConfig GUI from CCS", "SYSCONFIG_INTRO_PAGE.html#autotoc_md548", null ],
      [ "Opening SysConfig GUI from command line and makefiles", "SYSCONFIG_INTRO_PAGE.html#autotoc_md549", null ],
      [ "Using the SysConfig GUI", "SYSCONFIG_INTRO_PAGE.html#autotoc_md550", null ],
      [ "Generating Files using SysConfig", "SYSCONFIG_INTRO_PAGE.html#autotoc_md551", null ],
      [ "Understanding Generated Files", "SYSCONFIG_INTRO_PAGE.html#autotoc_md552", null ],
      [ "Tips and Tricks for SysConfig", "SYSCONFIG_INTRO_PAGE.html#autotoc_md553", null ]
    ] ],
    [ "Using SDK with TI Resource Explorer", "TIREX_INTRO_PAGE.html", [
      [ "Introduction", "TIREX_INTRO_PAGE.html#autotoc_md554", null ],
      [ "Using TI Resource Explorer from Browser", "TIREX_INTRO_PAGE.html#TIREX_BROWSER_USAGE", null ],
      [ "Using TI Resource Explorer from Desktop CCS", "TIREX_INTRO_PAGE.html#autotoc_md555", null ]
    ] ],
    [ "Adding Support For a Custom Flash Device", "CUSTOM_FLASH_SUPPORT_GUIDE.html", [
      [ "Introduction", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md646", [
        [ "Serial Flash Discoverable Parameters (SFDP)", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md647", null ]
      ] ],
      [ "Summary of steps needed to enable a new flash device", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md648", null ],
      [ "Step 1: Building the OSPI Flash Diagnostic example", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md649", null ],
      [ "Step 2: Configuring the flash via SysConfig", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md650", [
        [ "Selecting a Supported Flash on AM261x (LaunchPad)", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md651", null ],
        [ "Custom Flash Configuration", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md652", null ],
        [ "Case 1: Flash Supports SFDP", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md653", null ],
        [ "Case 2: Flash Doesn't Support SFDP", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md654", null ],
        [ "Case 3 (Rare Scenario): Flash Supports SFDP, but Protocol Configuration is Custom", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md655", null ]
      ] ],
      [ "Obtaining flash details from the SFDP table OR datasheet", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md656", null ],
      [ "Miscellaneous Debugging Tips and Tricks", "CUSTOM_FLASH_SUPPORT_GUIDE.html#autotoc_md657", null ]
    ] ],
    [ "Using MCU+SDK with CCS Cloud", "CCS_CLOUD_INTRO_PAGE.html", [
      [ "Introduction", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md612", null ],
      [ "Importing an example project to CCS Cloud", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md613", null ],
      [ "Building an example project", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md614", null ],
      [ "Running an example on the EVM/LaunchPad connected to the PC", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md616", null ],
      [ "Debugging the example", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md617", null ],
      [ "Example Logs", "CCS_CLOUD_INTRO_PAGE.html#autotoc_md618", null ]
    ] ],
    [ "Enabling Real Time Debug", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html", [
      [ "Introduction", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md619", null ],
      [ "Confirm CCS Features", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md620", null ],
      [ "Create Target Configuration File", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md621", null ],
      [ "Add Serial Command Monitor Software", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md622", null ],
      [ "Launch Real Time Debug", "REAL_TIME_DEBUG_SUPPORT_GUIDE.html#autotoc_md623", null ]
    ] ],
    [ "Performance Optimizations Guide", "PERFORMANCE_OPTIMIZATIONS_GUIDE.html", "PERFORMANCE_OPTIMIZATIONS_GUIDE" ],
    [ "Interrupt Priority Mask based Critical Sections for R5F", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html", [
      [ "Introduction", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md588", null ],
      [ "FreeRTOS Use Case", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md589", [
        [ "Enabling Interrupt Priority Mask Based Critical Sections", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md590", null ],
        [ "Entering and Exiting Critical Sections (FreeRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md591", [
          [ "Nested Critical Sections (FreeRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md592", null ],
          [ "Pseudocode Example (Task Context)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md593", null ],
          [ "Pseudocode Example (ISR Context, with nested interrupts enabled)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md594", null ]
        ] ]
      ] ],
      [ "NoRTOS Use Case", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md595", [
        [ "Entering and Exiting Critical Sections (NoRTOS)", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md596", [
          [ "Pseudocode Example", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md597", null ]
        ] ]
      ] ],
      [ "Example Case Study: Deep Nested Critical Sections", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md598", [
        [ "Scenario Overview", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md599", [
          [ "Additional Notes on Interrupt Triggering and Execution Order", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md600", null ]
        ] ],
        [ "Step-by-Step Execution", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md601", null ],
        [ "Execution Flow", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md602", null ],
        [ "Pseudocode", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md603", null ],
        [ "Key Observations", "INTERRUPT_PRIORITY_BASED_CRITICAL_SECTIONS_R5F.html#autotoc_md604", null ]
      ] ]
    ] ],
    [ "Enabling AM26x EVM Configuration Support in SysConfig", "EVM_SYSCONFIG_GUIDE.html", [
      [ "Introduction", "EVM_SYSCONFIG_GUIDE.html#autotoc_md474", [
        [ "EVM Features Enabled by SysConfig", "EVM_SYSCONFIG_GUIDE.html#autotoc_md475", null ]
      ] ],
      [ "Enabling EVM Support in SysConfig - Standalone", "EVM_SYSCONFIG_GUIDE.html#autotoc_md476", [
        [ "Configuring on-board Peripheral Hardware", "EVM_SYSCONFIG_GUIDE.html#autotoc_md477", null ],
        [ "Enabling External Header Signals", "EVM_SYSCONFIG_GUIDE.html#autotoc_md478", null ],
        [ "Enabling Header Signals via PinMux", "EVM_SYSCONFIG_GUIDE.html#autotoc_md479", null ]
      ] ],
      [ "Non-Configurable Interfaces", "EVM_SYSCONFIG_GUIDE.html#autotoc_md480", null ],
      [ "SDK Example", "EVM_SYSCONFIG_GUIDE.html#autotoc_md481", null ]
    ] ],
    [ "Enabling XIP or eXecute In Place", "BOOTFLOW_XIP.html", [
      [ "Introduction", "BOOTFLOW_XIP.html#autotoc_md493", null ],
      [ "Additional References", "BOOTFLOW_XIP.html#autotoc_md494", null ],
      [ "Pre-requisites", "BOOTFLOW_XIP.html#autotoc_md495", null ],
      [ "Enable XIP for an application", "BOOTFLOW_XIP.html#autotoc_md496", [
        [ "Using linker.cmd", "BOOTFLOW_XIP.html#autotoc_md497", null ],
        [ "Using Memory Configurator", "BOOTFLOW_XIP.html#autotoc_md498", [
          [ "Moving .rodata and .text to flash", "BOOTFLOW_XIP.html#autotoc_md499", null ],
          [ "Moving cfg rodata to internal memory", "BOOTFLOW_XIP.html#autotoc_md500", null ],
          [ "Moving CIO to internal memory", "BOOTFLOW_XIP.html#autotoc_md501", null ]
        ] ]
      ] ],
      [ "Enabling secure XIP using OTFA", "BOOTFLOW_XIP.html#autotoc_md502", [
        [ "Steps enable security in XIP image,", "BOOTFLOW_XIP.html#autotoc_md503", null ]
      ] ],
      [ "Debugging XIP applications", "BOOTFLOW_XIP.html#autotoc_md504", null ]
    ] ],
    [ "Configuring OptiFlash various IP", "OPTIFLASH_CONFIGURE.html", [
      [ "Introduction", "OPTIFLASH_CONFIGURE.html#autotoc_md722", null ],
      [ "How to configure RL2?", "OPTIFLASH_CONFIGURE.html#autotoc_md723", null ],
      [ "How to configure FLC.", "OPTIFLASH_CONFIGURE.html#autotoc_md724", null ],
      [ "How to configure RAT.", "OPTIFLASH_CONFIGURE.html#autotoc_md725", null ]
    ] ],
    [ "Migrating examples from package to package in AM261X", "SOC_MIGRATION.html", [
      [ "Installing dependencies", "SOC_MIGRATION.html#autotoc_md629", null ],
      [ "Setup", "SOC_MIGRATION.html#autotoc_md630", null ],
      [ "Migrating examples to AM261x variant/package", "SOC_MIGRATION.html#autotoc_md631", [
        [ "Excluding examples from migration", "SOC_MIGRATION.html#autotoc_md632", null ]
      ] ]
    ] ],
    [ "Trigonometric Math Unit Guide", "TMU_GUIDE.html", [
      [ "Introduction", "TMU_GUIDE.html#autotoc_md633", null ],
      [ "Support for Trigonometric Operations", "TMU_GUIDE.html#autotoc_md634", [
        [ "SIN Operation", "TMU_GUIDE.html#autotoc_md635", null ],
        [ "COS Operation", "TMU_GUIDE.html#autotoc_md636", null ],
        [ "ATAN Operation", "TMU_GUIDE.html#autotoc_md637", null ],
        [ "IEXP Operation", "TMU_GUIDE.html#autotoc_md638", null ],
        [ "LOG Operation", "TMU_GUIDE.html#autotoc_md639", null ],
        [ "QUADF Operation", "TMU_GUIDE.html#autotoc_md640", null ]
      ] ],
      [ "Context Save and Restore", "TMU_GUIDE.html#autotoc_md641", null ],
      [ "Compiler Support", "TMU_GUIDE.html#autotoc_md642", null ],
      [ "Steps to use TMU APIs", "TMU_GUIDE.html#autotoc_md643", null ],
      [ "See Also", "TMU_GUIDE.html#autotoc_md644", null ]
    ] ],
    [ "How to A/B Swap? Working of bootseg IP", "bootseg_ip_working.html", [
      [ "Introduction", "bootseg_ip_working.html#autotoc_md732", null ],
      [ "How to make 1st Half as Active Region", "bootseg_ip_working.html#autotoc_md733", null ],
      [ "How to make 2nd Half as Active Region", "bootseg_ip_working.html#autotoc_md734", null ]
    ] ],
    [ "How to use Flash Operation Scheduler Hardware", "FLSOPSKD_IP.html", [
      [ "Introduction", "FLSOPSKD_IP.html#autotoc_md735", [
        [ "Why is FLSOPSKD Hardware Engine?", "FLSOPSKD_IP.html#autotoc_md736", null ],
        [ "What is FLSOPSKD Hardware Engine?", "FLSOPSKD_IP.html#autotoc_md737", null ]
      ] ],
      [ "Example Firmware", "FLSOPSKD_IP.html#autotoc_md738", null ],
      [ "Using FLSOPSKD in Application", "FLSOPSKD_IP.html#autotoc_md739", null ]
    ] ],
    [ "Enabling safety on external flash", "OPTIFLASH_ECCM.html", [
      [ "Introduction", "OPTIFLASH_ECCM.html#autotoc_md780", null ],
      [ "How to enable ECCM module", "OPTIFLASH_ECCM.html#autotoc_md781", [
        [ "Write a config file", "OPTIFLASH_ECCM.html#autotoc_md782", null ],
        [ "Using the config file", "OPTIFLASH_ECCM.html#autotoc_md783", null ]
      ] ],
      [ "Additional details", "OPTIFLASH_ECCM.html#autotoc_md784", [
        [ "ECCM Module", "OPTIFLASH_ECCM.html#autotoc_md785", null ],
        [ "Important considerations", "OPTIFLASH_ECCM.html#autotoc_md786", null ],
        [ "Seeing the change", "OPTIFLASH_ECCM.html#autotoc_md787", null ]
      ] ]
    ] ],
    [ "Optishare", "OPTIFLASH_OPTISHARE.html", [
      [ "Introduction", "OPTIFLASH_OPTISHARE.html#autotoc_md813", null ],
      [ "Optishare (Summary)", "OPTIFLASH_OPTISHARE.html#autotoc_md814", null ],
      [ "Problem Statement", "OPTIFLASH_OPTISHARE.html#autotoc_md815", null ],
      [ "OptiShare as a solution", "OPTIFLASH_OPTISHARE.html#autotoc_md816", [
        [ "Implementation", "OPTIFLASH_OPTISHARE.html#autotoc_md817", [
          [ "Compile time", "OPTIFLASH_OPTISHARE.html#autotoc_md818", [
            [ "To enable optishare in SDK example:", "OPTIFLASH_OPTISHARE.html#autotoc_md819", null ],
            [ "To enable optishare in CCS", "OPTIFLASH_OPTISHARE.html#autotoc_md820", null ]
          ] ],
          [ "Runtime", "OPTIFLASH_OPTISHARE.html#autotoc_md821", null ]
        ] ]
      ] ],
      [ "How to Implement in a project", "OPTIFLASH_OPTISHARE.html#autotoc_md822", [
        [ "Build System Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md823", null ],
        [ "Memory Map Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md824", null ],
        [ "MPU settings", "OPTIFLASH_OPTISHARE.html#autotoc_md825", null ],
        [ "Shared Memory Specification File (mem_spec.json)", "OPTIFLASH_OPTISHARE.html#autotoc_md826", null ],
        [ "Code Changes", "OPTIFLASH_OPTISHARE.html#autotoc_md827", null ]
      ] ],
      [ "Performance Of OptiShare", "OPTIFLASH_OPTISHARE.html#autotoc_md828", [
        [ "Building MulticoreELF Binaries with Optishare", "OPTIFLASH_OPTISHARE.html#autotoc_md829", null ]
      ] ],
      [ "Final Remark", "OPTIFLASH_OPTISHARE.html#autotoc_md830", null ]
    ] ],
    [ "Enabling Optishare In CCS", "OPTIFLASH_OPTISHARE_CCS.html", [
      [ "Introduction", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md831", null ],
      [ "Enabling Optishare", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md832", null ],
      [ "Building the Application", "OPTIFLASH_OPTISHARE_CCS.html#autotoc_md833", null ]
    ] ],
    [ "How to add compiler generated sections for instrumentation binaries?", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html", [
      [ "Introduction", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md726", [
        [ "Using Memory Configurator", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md727", null ],
        [ "Linker changes", "INSTRUMENTED_APPLICATION_SPECIAL_SECTION_ADD.html#autotoc_md728", null ]
      ] ]
    ] ],
    [ "Changes in linker/Memory Configurator for Smart Placement", "SMART_PLACEMENT_LINKER_CHANGE.html", [
      [ "Introduction", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md729", null ],
      [ "Linker changes", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md730", null ],
      [ "Memory Configurator Changes", "SMART_PLACEMENT_LINKER_CHANGE.html#autotoc_md731", null ]
    ] ]
];