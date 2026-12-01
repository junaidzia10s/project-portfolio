window.PORTFOLIO = {
  "profile": {
    "name": "Junaid Zia",
    "headline": "Electrical engineer. From device physics to intelligent systems.",
    "intro": "I design semiconductor models, embedded AI pipelines and connected hardware. My work spans the physics of atomically thin transistors, digital IC implementation, manufacturing intelligence and autonomous aerial systems.",
    "email": "ziajunny@gmail.com",
    "portrait": "portrait",
    "availability": "Open to graduate research and engineering opportunities",
    "location": "Universiti Malaya · Electrical Engineering",
    "cv": "assets/JunaidZia_ResearchCV.pdf",
    "whatsapp": "+60168732473"
  },
  "projects": [
    {
      "id": "mos2",
      "title": "Strain engineering in MoS₂ transistors",
      "category": "Semiconductors",
      "year": "2026",
      "context": "Universiti Malaya · Semiconductor device modelling",
      "summary": "A device-level computational study of atomically thin semiconductor channels under mechanical strain.",
      "cover": "mos2-figure",
      "tags": [
        "COMSOL",
        "2D materials",
        "Device physics"
      ],
      "metrics": [
        [
          "1L / 2L",
          "Channel configurations"
        ],
        [
          "0–0.7%",
          "Prescribed strain sweep"
        ],
        [
          "Silver",
          "UM i-Fest 2026"
        ]
      ],
      "question": "I designed a controlled comparison of monolayer and bilayer MoS₂ field-effect transistors. Both configurations share a 3.5 µm channel length, 6.8 µm width, 300 nm silicon dioxide dielectric, 2 µm silicon back gate and 50 nm gold contacts. The channel thickness changes from 0.7 nm to 1.4 nm, allowing the study to isolate layer-dependent material behaviour.",
      "approach": "I developed a two-dimensional finite-element drift–diffusion model in the COMSOL Semiconductor Module, coupling Poisson’s equation with carrier continuity and drift–diffusion transport. The material definitions incorporate bandgap, electron affinity, permittivity and mobility; ideal Ohmic contacts establish the electrical boundary conditions. I refined the mesh around the channel and contact interfaces to resolve the active regions.",
      "results": "I built the complete model, established its geometry and material definitions, organised the parametric studies, compared the device behaviour with published literature and presented the engineering findings at UM i-Fest. The work earned a Silver Award and an A for my final-year project.",
      "scope": "Individual device simulation project supervised by Dr. Mohammad Aminul Islam. The methodology uses prescribed strain and finite-element electrical modelling.",
      "figures": [
        [
          "device",
          "Bottom-gated device architecture"
        ],
        [
          "mesh",
          "Finite-element mesh refinement"
        ],
        [
          "cross-section",
          "Two-dimensional computational domain"
        ]
      ],
      "photo": "",
      "hero": "fest-presentation",
      "heroKind": "photo",
      "role": "Independent modelling & simulation",
      "sections": [
        {
          "title": "The architecture",
          "text": "I designed a controlled comparison of monolayer and bilayer MoS₂ field-effect transistors. Both configurations share a 3.5 µm channel length, 6.8 µm width, 300 nm silicon dioxide dielectric, 2 µm silicon back gate and 50 nm gold contacts. The channel thickness changes from 0.7 nm to 1.4 nm, allowing the study to isolate layer-dependent material behaviour.",
          "image": "device",
          "caption": "Bottom-gated device architecture",
          "kind": "diagram"
        },
        {
          "title": "From equations to a device model",
          "text": "I developed a two-dimensional finite-element drift–diffusion model in the COMSOL Semiconductor Module, coupling Poisson’s equation with carrier continuity and drift–diffusion transport. The material definitions incorporate bandgap, electron affinity, permittivity and mobility; ideal Ohmic contacts establish the electrical boundary conditions. I refined the mesh around the channel and contact interfaces to resolve the active regions.",
          "image": "mesh",
          "caption": "Finite-element mesh refinement",
          "kind": "diagram"
        },
        {
          "title": "A controlled electromechanical workflow",
          "text": "I implemented prescribed tensile strain through literature-based functions for mobility, bandgap and electron affinity. A consistent strain sweep and matched gate/drain biases let me extract transfer and output characteristics, threshold voltage, subthreshold swing and current sensitivity. I designed the study around an engineering decision: how channel layer count can inform flexible sensing and switching architectures.",
          "image": "cross-section",
          "caption": "Two-dimensional computational domain",
          "kind": "diagram"
        },
        {
          "title": "Building the complete device model",
          "text": "I built the complete model, established its geometry and material definitions, organised the parametric studies, compared the device behaviour with published literature and presented the engineering findings at UM i-Fest. The work earned a Silver Award and an A for my final-year project.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "wafer",
      "title": "Smart Operator / AI wafer inspection",
      "category": "Semiconductors",
      "year": "2024",
      "context": "Texas Instruments · Engineering Innovation Challenge",
      "summary": "An AI-assisted inspection and decision system designed around real semiconductor manufacturing choices.",
      "cover": "wafer-prototype",
      "tags": [
        "TinyCNN",
        "Python",
        "Manufacturing AI"
      ],
      "metrics": [
        [
          "1st",
          "Texas Instruments challenge"
        ],
        [
          "TinyCNN",
          "Defect classification"
        ],
        [
          "3",
          "Disposition decisions"
        ]
      ],
      "question": "I designed Smart Operator to connect image-based defect identification with manufacturing disposition. The input is a wafer map; the output combines defect class, classification confidence and severity with accept, rework or scrap recommendations.",
      "approach": "I developed the TinyCNN classification approach around convolutional feature extraction, dropout and fully connected classification layers. The model processes spatial defect patterns rather than treating wafer maps as unstructured records. I connected model probabilities to a severity-index and decision layer, so the output could be interpreted in an operator-facing workflow.",
      "results": "I led the technical direction, developed the classification and decision-support concept, organised the prototype workflow and communicated the manufacturing case. Smart Operator earned first prize in the Texas Instruments Engineering Innovation Challenge.",
      "scope": "First prize · Texas Instruments, 2024. AI-assisted inspection and manufacturing decision-support prototype.",
      "figures": [
        [
          "wafer-flow",
          "Decision-making workflow from the project presentation"
        ],
        [
          "wafer-charts",
          "Manufacturing analysis interface"
        ]
      ],
      "photo": "",
      "hero": "wafer-results",
      "heroKind": "screen",
      "role": "Project lead · AI & decision system",
      "sections": [
        {
          "title": "From wafer map to decision",
          "text": "I designed Smart Operator to connect image-based defect identification with manufacturing disposition. The input is a wafer map; the output combines defect class, classification confidence and severity with accept, rework or scrap recommendations.",
          "image": "wafer-flow",
          "caption": "Decision-making workflow from the project presentation",
          "kind": "diagram"
        },
        {
          "title": "Lightweight intelligence",
          "text": "I developed the TinyCNN classification approach around convolutional feature extraction, dropout and fully connected classification layers. The model processes spatial defect patterns rather than treating wafer maps as unstructured records. I connected model probabilities to a severity-index and decision layer, so the output could be interpreted in an operator-facing workflow.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Manufacturing economics",
          "text": "I extended the system to evaluate expected yield, defect severity, estimated rework costs and downtime implications. The decision-support interface presents recommendations alongside comparative visualisations, connecting classification output to practical production choices. Cost and yield calculations are scenario estimates used in the engineering concept.",
          "image": "wafer-charts",
          "caption": "Manufacturing analysis interface",
          "kind": "screen"
        },
        {
          "title": "From classifier to manufacturing decisions",
          "text": "I led the technical direction, developed the classification and decision-support concept, organised the prototype workflow and communicated the manufacturing case. Smart Operator earned first prize in the Texas Instruments Engineering Innovation Challenge.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "edge-ai",
      "title": "Energy-efficient Edge AI for UAV surveillance",
      "category": "Edge AI & robotics",
      "year": "2025",
      "context": "Taiwan Integrated Command and Control Center",
      "summary": "Hardware-aware computer vision, evaluated across numerical precision, throughput and energy cost.",
      "cover": "jetson",
      "tags": [
        "Jetson Orin",
        "TensorRT",
        "PyTorch"
      ],
      "metrics": [
        [
          "FP16 / INT8",
          "Precision configurations"
        ],
        [
          "512²",
          "Input resolution"
        ],
        [
          "150",
          "Aerial images"
        ]
      ],
      "question": "I developed a semantic-segmentation pipeline using DeepLabV3 with a MobileNetV3 backbone for UAV surveillance. Flood imagery served as the evaluated use case. I organised a 150-image dataset into 120 training and 30 validation examples at 512 × 512 resolution and designed a consistent evaluation protocol around segmentation quality and energy efficiency.",
      "approach": "I established the PyTorch-to-ONNX-to-TensorRT workflow and evaluated FP16, INT8 and mixed-precision configurations. The experimental design held resolution and evaluation data constant while tracking throughput, latency, IoU, Dice and power. I used energy per frame and energy-delay product to compare configurations on a common basis.",
      "results": "I designed the evaluation pipeline, organised model training and export, implemented the precision comparisons and developed the benchmarking methodology. The work connects computer vision, embedded computation and energy-aware system design.",
      "scope": "TEEP AsiaPlus research · Taiwan Integrated Command and Control Center, 2025. Embedded surveillance optimisation; flood segmentation was the evaluation task.",
      "figures": [
        [
          "control-room",
          "Taiwan research environment"
        ],
        [
          "precision-tradeoff",
          "Accuracy and power comparison; projected FP32 reference"
        ],
        [
          "gating",
          "Frame-gating evaluation"
        ]
      ],
      "photo": "",
      "hero": "jetson-enclosure",
      "heroKind": "photo",
      "role": "AI pipeline design & optimisation",
      "sections": [
        {
          "title": "Aerial perception on embedded hardware",
          "text": "I developed a semantic-segmentation pipeline using DeepLabV3 with a MobileNetV3 backbone for UAV surveillance. Flood imagery served as the evaluated use case. I organised a 150-image dataset into 120 training and 30 validation examples at 512 × 512 resolution and designed a consistent evaluation protocol around segmentation quality and energy efficiency.",
          "image": "control-room",
          "caption": "Taiwan research environment",
          "kind": "photo"
        },
        {
          "title": "Precision and deployment",
          "text": "I established the PyTorch-to-ONNX-to-TensorRT workflow and evaluated FP16, INT8 and mixed-precision configurations. The experimental design held resolution and evaluation data constant while tracking throughput, latency, IoU, Dice and power. I used energy per frame and energy-delay product to compare configurations on a common basis.",
          "image": "precision-tradeoff",
          "caption": "Accuracy and power comparison; projected FP32 reference",
          "kind": "diagram"
        },
        {
          "title": "Time as an optimisation variable",
          "text": "I evaluated temporal inference by processing selected frames rather than every frame. The frame-gating study compares operating points using segmentation quality and power draw, identifying an energy–accuracy trade-off for resource-constrained surveillance. The reported benchmark used CPU execution and a projected FP32 reference.",
          "image": "gating",
          "caption": "Frame-gating evaluation",
          "kind": "diagram"
        },
        {
          "title": "Designing the evaluation pipeline",
          "text": "I designed the evaluation pipeline, organised model training and export, implemented the precision comparisons and developed the benchmarking methodology. The work connects computer vision, embedded computation and energy-aware system design.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "governor",
      "title": "Adaptive Edge AI Power Governor",
      "category": "Edge AI & robotics",
      "year": "2025",
      "context": "Taiwan Integrated Command and Control Center",
      "summary": "A real-time control application for precision selection, frame scheduling and embedded power telemetry.",
      "cover": "governor-fp16",
      "tags": [
        "Python",
        "Tkinter",
        "Telemetry"
      ],
      "metrics": [
        [
          "3",
          "Inference modes"
        ],
        [
          "500 ms",
          "Power sampling"
        ],
        [
          "10 s",
          "Rolling average"
        ]
      ],
      "question": "I developed a Python/Tkinter application that unifies inference, power telemetry, scheduling and visualisation. The software is organised around an inference worker, a power-monitor module, a results logger and a graphical interface controller. Each component has a specific responsibility, so the interface remains a coherent control surface during live operation.",
      "approach": "I implemented configurable frame gating and runtime selection of FP16, INT8 and mixed-precision engines. Intermediate frames reuse cached predictions when gating is enabled. The architecture includes CUDA context management and engine hot-swapping, with the operating configuration controlled from the interface.",
      "results": "I developed the governor as a distinct runtime deliverable after the benchmarking study, converting an experimental workflow into an interactive engineering tool. I designed its control logic, interface and telemetry flow to support rapid comparison of inference configurations.",
      "scope": "TEEP AsiaPlus research · Taiwan Integrated Command and Control Center, 2025. Runtime software prototype developed after the Edge AI benchmarking study.",
      "figures": [
        [
          "governor-architecture",
          "Functional architecture of the governor"
        ],
        [
          "governor-int8",
          "Precision-selection interface"
        ]
      ],
      "photo": "",
      "hero": "governor-gated",
      "heroKind": "screen",
      "role": "Software architecture & implementation",
      "sections": [
        {
          "title": "Runtime control architecture",
          "text": "I developed a Python/Tkinter application that unifies inference, power telemetry, scheduling and visualisation. The software is organised around an inference worker, a power-monitor module, a results logger and a graphical interface controller. Each component has a specific responsibility, so the interface remains a coherent control surface during live operation.",
          "image": "governor-architecture",
          "caption": "Functional architecture of the governor",
          "kind": "diagram"
        },
        {
          "title": "Dynamic operating modes",
          "text": "I implemented configurable frame gating and runtime selection of FP16, INT8 and mixed-precision engines. Intermediate frames reuse cached predictions when gating is enabled. The architecture includes CUDA context management and engine hot-swapping, with the operating configuration controlled from the interface.",
          "image": "governor-int8",
          "caption": "Precision-selection interface",
          "kind": "screen"
        },
        {
          "title": "Telemetry that informs decisions",
          "text": "I integrated tegrastats power readings sampled every 500 ms, a rolling ten-second average, frame-rate and latency indicators, and segmentation-quality metrics. Continuous CSV logging captures the data for later analysis. The dashboard brings model configuration and measured system behaviour together in one workspace.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Making optimisation operational",
          "text": "I developed the governor as a distinct runtime deliverable after the benchmarking study, converting an experimental workflow into an interactive engineering tool. I designed its control logic, interface and telemetry flow to support rapid comparison of inference configurations.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "asem",
      "title": "Digital IC implementation / RTL to layout",
      "category": "Semiconductors",
      "year": "2025",
      "context": "Advanced Semiconductor Academy of Malaysia",
      "summary": "A physical-design workflow connecting logic synthesis, design-for-test and timing analysis.",
      "cover": "power-grid",
      "tags": [
        "Design Compiler",
        "ICC2",
        "PrimeTime"
      ],
      "metrics": [
        [
          "32 nm",
          "SAED design library"
        ],
        [
          "5 ns",
          "Clock constraint"
        ],
        [
          "DFT",
          "Scan insertion"
        ]
      ],
      "question": "I implemented the digital IC flow using Synopsys Design Compiler, with Verilog RTL, timing constraints and technology-library mapping. I established the synthesis environment through Tcl, configured the 5 ns clock constraint and carried out muxed scan insertion with two scan chains. The design was prepared for downstream physical implementation.",
      "approach": "I developed the floorplan, power distribution network, standard-cell placement and clock-tree synthesis workflow in IC Compiler II. The implementation connects logical hierarchy to physical constraints: placement, interconnect geometry, power delivery and clock distribution.",
      "results": "I carried out the technical implementation across the three Synopsys environments, configured the design constraints and developed the physical-design workflow. The project demonstrates my ability to navigate an industry-standard EDA toolchain from RTL to post-layout analysis.",
      "scope": "Digital IC implementation using the SAED educational technology library. Design Compiler · IC Compiler II · PrimeTime.",
      "figures": [
        [
          "metal-vias",
          "Interconnect and via structure"
        ],
        [
          "asem-photo",
          "Semiconductor training experience"
        ]
      ],
      "photo": "",
      "hero": "floorplan",
      "heroKind": "screen",
      "role": "End-to-end EDA implementation",
      "sections": [
        {
          "title": "Logic synthesis and testability",
          "text": "I implemented the digital IC flow using Synopsys Design Compiler, with Verilog RTL, timing constraints and technology-library mapping. I established the synthesis environment through Tcl, configured the 5 ns clock constraint and carried out muxed scan insertion with two scan chains. The design was prepared for downstream physical implementation.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Physical architecture",
          "text": "I developed the floorplan, power distribution network, standard-cell placement and clock-tree synthesis workflow in IC Compiler II. The implementation connects logical hierarchy to physical constraints: placement, interconnect geometry, power delivery and clock distribution.",
          "image": "metal-vias",
          "caption": "Interconnect and via structure",
          "kind": "screen"
        },
        {
          "title": "Timing-driven verification",
          "text": "I used PrimeTime for static timing analysis of setup and hold paths, interpreting the post-layout timing reports against the selected clock constraint. I organised the synthesis, placement, routing and analysis stages into a repeatable Tcl-driven engineering flow.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Owning the RTL-to-layout workflow",
          "text": "I carried out the technical implementation across the three Synopsys environments, configured the design constraints and developed the physical-design workflow. The project demonstrates my ability to navigate an industry-standard EDA toolchain from RTL to post-layout analysis.",
          "image": "asem-photo",
          "caption": "Semiconductor training experience",
          "kind": "photo"
        }
      ]
    },
    {
      "id": "wearable",
      "title": "Intelligent wearable stress monitoring",
      "category": "Sensing & embedded",
      "year": "2026",
      "context": "Universiti Malaya · Embedded sensing",
      "summary": "An embedded sensing system connecting physiological signals, wireless communication and an application interface.",
      "cover": "wearable-prototype",
      "tags": [
        "EDA/GSR",
        "PPG",
        "Arduino ESP32"
      ],
      "metrics": [
        [
          "EDA",
          "Skin conductance"
        ],
        [
          "PPG",
          "Optical pulse sensing"
        ],
        [
          "BLE",
          "Wireless communication"
        ]
      ],
      "question": "I developed a wrist-worn engineering concept combining electrodermal activity, photoplethysmography and accelerometer data. Skin conductance and optical pulse signals provide complementary physiological measurements, while movement information gives context to changes in sensor readings. The design uses WESAD as a reference for stress-related signal analysis.",
      "approach": "I designed the hardware architecture using an Arduino Nano ESP32, an analogue GSR input, digital PPG and motion-sensor communication, a battery-powered enclosure and vibration feedback. Bluetooth Low Energy connects the embedded device to the monitoring interface. The prototype brings sensing, power and communications into a compact form factor.",
      "results": "I drove the embedded sensing and system-integration work, connecting the sensor architecture, prototype testing and application-facing workflow. The project combines electrical design, physiological signals and software in one wearable engineering system.",
      "scope": "Wearable engineering prototype · Universiti Malaya. Multimodal sensing and embedded integration.",
      "figures": [
        [
          "wearable-circuit",
          "Arduino Nano ESP32 and sensing circuit"
        ],
        [
          "wearable-signal",
          "Original signal-acquisition interface"
        ],
        [
          "wearable-app",
          "Monitoring dashboard prototype"
        ]
      ],
      "photo": "",
      "hero": "wearable-presentation",
      "heroKind": "photo",
      "role": "Embedded design & sensor integration",
      "sections": [
        {
          "title": "A multimodal sensing architecture",
          "text": "I developed a wrist-worn engineering concept combining electrodermal activity, photoplethysmography and accelerometer data. Skin conductance and optical pulse signals provide complementary physiological measurements, while movement information gives context to changes in sensor readings. The design uses WESAD as a reference for stress-related signal analysis.",
          "image": "wearable-circuit",
          "caption": "Arduino Nano ESP32 and sensing circuit",
          "kind": "diagram"
        },
        {
          "title": "Embedded integration",
          "text": "I designed the hardware architecture using an Arduino Nano ESP32, an analogue GSR input, digital PPG and motion-sensor communication, a battery-powered enclosure and vibration feedback. Bluetooth Low Energy connects the embedded device to the monitoring interface. The prototype brings sensing, power and communications into a compact form factor.",
          "image": "wearable-signal",
          "caption": "Original signal-acquisition interface",
          "kind": "screen"
        },
        {
          "title": "An interface for context",
          "text": "I developed the monitoring concept around a dashboard, BLE pairing, weekly summaries and user feedback. The interface design connects sensor measurements with the wearer’s reported context, creating a practical way to examine patterns rather than relying on a single physiological signal.",
          "image": "wearable-app",
          "caption": "Monitoring dashboard prototype",
          "kind": "screen"
        },
        {
          "title": "From sensing to system integration",
          "text": "I drove the embedded sensing and system-integration work, connecting the sensor architecture, prototype testing and application-facing workflow. The project combines electrical design, physiological signals and software in one wearable engineering system.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "lambda",
      "title": "Lambda Sweep / preference-guided AI explorer",
      "category": "Software & analytics",
      "year": "2025",
      "context": "National Chung Cheng University, Taiwan",
      "summary": "An interactive decision-modelling tool that makes the effect of preference weighting visible.",
      "cover": "lambda-sweep",
      "tags": [
        "Interactive analytics",
        "Decision modelling",
        "Data export"
      ],
      "metrics": [
        [
          "λ",
          "Preference parameter"
        ],
        [
          "PR / ROC",
          "Quality comparison"
        ],
        [
          "CSV / JSON",
          "Data export"
        ]
      ],
      "question": "I developed Lambda Sweep to make the choice between candidate AI artifacts transparent. Each candidate is described by confusion-matrix inputs such as true positives and false positives; dataset totals establish the evaluation context. The application turns those inputs into comparable quality and cost information.",
      "approach": "I designed an interactive sweep of the preference weight λ to identify the candidate selected across different weighting regions. The stepped optimal-choice chart makes the transition boundaries visible, so a user can understand when one candidate becomes preferable to another.",
      "results": "I developed the application workflow around parameter exploration, data entry, metric calculation, visual comparison and export. Lambda Sweep demonstrates how I turn a mathematical decision problem into an accessible software interface.",
      "scope": "National Chung Cheng University · Taiwan, 2025. Interactive preference modelling and decision analytics.",
      "figures": [
        [
          "lambda-input",
          "Dataset inputs and CSV import"
        ],
        [
          "lambda-quality",
          "PR / ROC quality view"
        ]
      ],
      "photo": "",
      "hero": "lambda-table",
      "heroKind": "screen",
      "role": "Software development & optimisation",
      "sections": [
        {
          "title": "The decision problem",
          "text": "I developed Lambda Sweep to make the choice between candidate AI artifacts transparent. Each candidate is described by confusion-matrix inputs such as true positives and false positives; dataset totals establish the evaluation context. The application turns those inputs into comparable quality and cost information.",
          "image": "lambda-input",
          "caption": "Dataset inputs and CSV import",
          "kind": "screen"
        },
        {
          "title": "Preference-guided selection",
          "text": "I designed an interactive sweep of the preference weight λ to identify the candidate selected across different weighting regions. The stepped optimal-choice chart makes the transition boundaries visible, so a user can understand when one candidate becomes preferable to another.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Interactive comparison",
          "text": "I integrated precision–recall and ROC-style comparison views with an artifact table, implied-preference analysis and chart/data export. The interface makes it possible to adjust inputs, inspect the effect on candidate selection and preserve the analysis as CSV, JSON or PNG.",
          "image": "lambda-quality",
          "caption": "PR / ROC quality view",
          "kind": "screen"
        },
        {
          "title": "Turning a model into a usable tool",
          "text": "I developed the application workflow around parameter exploration, data entry, metric calculation, visual comparison and export. Lambda Sweep demonstrates how I turn a mathematical decision problem into an accessible software interface.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "flight",
      "title": "AI-based autonomous UAV flight control",
      "category": "Edge AI & robotics",
      "year": "2025",
      "context": "Taiwan Integrated Command and Control Center",
      "summary": "A research workstream linking aerial perception, simulation, geospatial localisation and flight-control software.",
      "cover": "taiwan-uav",
      "tags": [
        "ROS 2",
        "PX4",
        "Gazebo"
      ],
      "metrics": [
        [
          "ROS 2",
          "Modular robotics"
        ],
        [
          "PX4",
          "Flight stack"
        ],
        [
          "GPS",
          "Geospatial mapping"
        ]
      ],
      "question": "The system brings ROS 2, PX4, MAVROS and Gazebo together in a software-in-the-loop environment. A simulated camera stream supplies aerial imagery for perception, while the flight stack provides vehicle state and navigation control. My work within this research stream focused on technical development and integration of UAV-oriented engineering.",
      "approach": "The research architecture combines image classification, semantic segmentation and spatial localisation. Camera-coordinate transformations and vehicle pose link segmented regions to geospatial information and waypoint-based navigation. The work connects visual interpretation with vehicle-level decision-making.",
      "results": "I undertook significant technical work within the autonomous UAV research stream, connecting my interests in embedded AI, perception and system integration. This work sits alongside my separate energy-optimisation and runtime-control projects.",
      "scope": "Taiwan Integrated Command and Control Center · 2025. Architecture illustrations and earlier implementation context: Ayush Kumar, AI-Based Smart Flight Control for UAV Systems.",
      "figures": [
        [
          "gazebo",
          "Gazebo simulation environment"
        ],
        [
          "navigation-architecture",
          "Perception and navigation architecture"
        ],
        [
          "fault-control",
          "Fault-tolerant control architecture"
        ],
        [
          "segmentation-pipeline",
          "Aerial image segmentation workflow"
        ]
      ],
      "photo": "",
      "hero": "flight-photo",
      "heroKind": "photo",
      "role": "UAV research & technical development",
      "sections": [
        {
          "title": "Integrated autonomy architecture",
          "text": "The system brings ROS 2, PX4, MAVROS and Gazebo together in a software-in-the-loop environment. A simulated camera stream supplies aerial imagery for perception, while the flight stack provides vehicle state and navigation control. My work within this research stream focused on technical development and integration of UAV-oriented engineering.",
          "image": "gazebo",
          "caption": "Gazebo simulation environment",
          "kind": "screen"
        },
        {
          "title": "Perception to navigation",
          "text": "The research architecture combines image classification, semantic segmentation and spatial localisation. Camera-coordinate transformations and vehicle pose link segmented regions to geospatial information and waypoint-based navigation. The work connects visual interpretation with vehicle-level decision-making.",
          "image": "navigation-architecture",
          "caption": "Perception and navigation architecture",
          "kind": "diagram"
        },
        {
          "title": "Robust flight-control design",
          "text": "The system design includes fault-tolerant offboard control, heartbeat and mode monitoring, and fallback behaviour for communication interruptions. The architecture connects perception, state monitoring and flight control through modular robotics interfaces.",
          "image": "fault-control",
          "caption": "Fault-tolerant control architecture",
          "kind": "diagram"
        },
        {
          "title": "My technical work in aerial robotics",
          "text": "I undertook significant technical work within the autonomous UAV research stream, connecting my interests in embedded AI, perception and system integration. This work sits alongside my separate energy-optimisation and runtime-control projects.",
          "image": "segmentation-pipeline",
          "caption": "Aerial image segmentation workflow",
          "kind": "diagram"
        }
      ]
    },
    {
      "id": "skyeagle",
      "title": "SkyEagle / intelligent reconnaissance UAV",
      "category": "Edge AI & robotics",
      "year": "2024",
      "context": "MRANTI · RiOD Robot Drone Competition",
      "summary": "A prize-winning UAV concept connecting aerial vision, disaster-response mapping and extended-operation design.",
      "cover": "sky-hardware",
      "tags": [
        "Robotics",
        "Computer vision",
        "UAV design"
      ],
      "metrics": [
        [
          "2nd",
          "MRANTI RiOD prize"
        ],
        [
          "YOLOv8",
          "Onboard vision concept"
        ],
        [
          "2024",
          "Recognition year"
        ]
      ],
      "question": "I led the technical direction for SkyEagle, a reconnaissance UAV designed around disaster-response scenarios. I developed the engineering concept to connect aerial observation, debris-aware path planning and support for workers navigating affected areas. The system concept brings perception, mapping and operational design together.",
      "approach": "I designed the onboard recognition approach around YOLOv8 and Raspberry Pi 4, including the head-counting simulation presented for the competition. The concept combines image recognition and GPS information to create spatially informed civilian statistics and communicate them through an application.",
      "results": "I led the technical development and engineering presentation of SkyEagle, bringing together UAV hardware, embedded vision, navigation and power-system concepts. The project received second prize at the MRANTI RiOD Robot Drone Competition.",
      "scope": "Second prize · Malaysian Research Accelerator for Technology & Innovation (MRANTI), 2024. Technical project leadership and reconnaissance UAV design.",
      "figures": [
        [
          "sky-outdoor",
          "Outdoor competition environment"
        ],
        [
          "sky-selfie",
          "At the drone competition"
        ]
      ],
      "photo": "",
      "hero": "sky-team",
      "heroKind": "photo",
      "role": "Technical project lead",
      "sections": [
        {
          "title": "Reconnaissance system design",
          "text": "I led the technical direction for SkyEagle, a reconnaissance UAV designed around disaster-response scenarios. I developed the engineering concept to connect aerial observation, debris-aware path planning and support for workers navigating affected areas. The system concept brings perception, mapping and operational design together.",
          "image": "sky-outdoor",
          "caption": "Outdoor competition environment",
          "kind": "photo"
        },
        {
          "title": "Embedded computer vision",
          "text": "I designed the onboard recognition approach around YOLOv8 and Raspberry Pi 4, including the head-counting simulation presented for the competition. The concept combines image recognition and GPS information to create spatially informed civilian statistics and communicate them through an application.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        },
        {
          "title": "Navigation and extended operation",
          "text": "I developed the navigation concept around coordinate initialisation and path visualisation. I also explored distributed wireless-charging stations as an approach to extending the operational duty cycle, including a charging-circuit schematic and simulation in the design presentation. These subsystems formed the engineering roadmap for the UAV.",
          "image": "sky-selfie",
          "caption": "At the drone competition",
          "kind": "photo"
        },
        {
          "title": "Leading the engineering direction",
          "text": "I led the technical development and engineering presentation of SkyEagle, bringing together UAV hardware, embedded vision, navigation and power-system concepts. The project received second prize at the MRANTI RiOD Robot Drone Competition.",
          "image": null,
          "caption": "",
          "kind": "diagram"
        }
      ]
    }
  ],
  "featured": [
    "mos2",
    "wafer",
    "edge-ai",
    "asem"
  ],
  "awards": [
    {
      "title": "Research Excellence Award",
      "event": "Universiti Malaya",
      "year": "2026",
      "detail": "Issued By: Universiti Malaya",
      "image": "university-malaya-logo",
      "project": null
    },
    {
      "title": "TEEP AsiaPlus Research Grant",
      "event": "Government of Taiwan",
      "year": "2025",
      "detail": "Issued By: Government of Taiwan",
      "image": "taiwan-recognition",
      "project": null
    },
    {
      "title": "Outstanding Project Award",
      "event": "Advanced Semiconductor Academy of Malaysia",
      "year": "2025",
      "detail": "Issued By: Advanced Semiconductor Academy of Malaysia",
      "image": "asem-event",
      "project": null
    },
    {
      "title": "Texas Instruments Engineering Innovation Challenge (1st Prize)",
      "event": "Texas Instruments",
      "year": "2024",
      "detail": "Issued By: Texas Instruments",
      "image": "ti-team",
      "project": null
    },
    {
      "title": "MRANTI RiOD Robot Drone Competition (2nd Prize)",
      "event": "MRANTI",
      "year": "2024",
      "detail": "Issued By: MRANTI",
      "image": "sky-award",
      "project": null
    },
    {
      "title": "Gold Medalist, National Level Science Talent Search Exam Awarding",
      "event": "Unified Council (India)",
      "year": "2019",
      "detail": "Issued By: Unified Council (India)",
      "image": "unified-council",
      "project": null
    }
  ],
  "theme": {
    "accent": "#c8102e",
    "background": "#f8f6f2",
    "font": "Arial, Helvetica, sans-serif"
  }
};
