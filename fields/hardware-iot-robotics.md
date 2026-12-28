# Hardware, IoT and making

## Electronics

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Microcontroller | Small chip that runs one program | "Arduino thing" | Which microcontroller suits a battery sensor with Wi-Fi?
Single-board computer | Full computer on one board | "Raspberry Pi" | Do I need a single-board computer or a microcontroller?
GPIO | Pins for input and output | "the pins" | Give me a GPIO wiring table.
Sensor | Measures the world | "detect motion" | Choose a motion sensor and explain its limits.
Actuator | Makes something move | "motor to open it" | Size an actuator for a 2 kg lid.
Servo / stepper motor | Moves to an angle / in exact steps | "motor I can control" | Servo or stepper for a camera slider?
PWM | Fast switching to control power | "dim the light" | Dim the LED with PWM.
Breadboard | Board for solder-free testing | "try the circuit" | Give a breadboard layout step by step.
Schematic | Diagram of a circuit | "wiring picture" | Describe the schematic as a netlist and check it.
PCB | Printed circuit board | "a real board" | Review this PCB plan before ordering.
Pull-up resistor | Keeps a pin at a known level | "button acts random" | Do I need a pull-up resistor here?
Voltage regulator | Holds voltage steady | "it needs 3.3V" | Choose a regulator from 12V to 3.3V at 500mA.
Datasheet | Official specifications | "chip info" | Use this datasheet to find the maximum current, citing the page.
BOM | Bill of materials | "parts list" | Make a BOM with quantity and alternatives.

## Connected devices

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
IoT | Everyday devices online | "smart home" | Design an IoT plant monitor.
Firmware | Software on the device | "code inside it" | Write firmware that reads the sensor every 10 minutes.
MQTT | Light messaging for devices | "devices talk" | Publish readings over MQTT.
BLE | Low-energy Bluetooth | "connect to phone" | Send data over BLE to a phone.
I2C / SPI / UART | Ways chips exchange data | "connect the screen" | Is I2C or SPI better for this display?
Deep sleep | Very low power mode | "battery dies fast" | Use deep sleep and estimate battery life.
Edge computing | Processing on the device | "without the cloud" | Run detection at the edge.
Firmware OTA | Wireless firmware update | "update without a cable" | Add signed OTA firmware updates with rollback.
Telemetry | Measurements sent back | "send me the stats" | Define telemetry fields and frequency.

## Making and robotics

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
CAD | Designing objects precisely | "3D design" | Make a parametric CAD model of a phone stand.
Parametric design | Shape driven by variables | "change the size easily" | Make width and angle parameters.
Tolerance | Allowed size difference | "doesn't fit" | Add 0.2mm tolerance for a printed press fit.
STL / STEP | Mesh / exact solid file | "file for the printer" | Export STL for printing and STEP for editing.
Infill | Inside fill of a print | "strong but light" | Suggest infill for a shelf bracket.
Overhang and supports | Parts printed over air | "print droops" | Redesign it to avoid supports.
Load-bearing | Must carry weight | "won't break" | It is load-bearing at 10 kg. Include a safety factor.
Degrees of freedom | Independent ways to move | "how it can move" | How many degrees of freedom does this arm need?
PID controller | Corrects error smoothly | "it wobbles" | Write a PID controller and a tuning procedure.
Closed-loop control | Uses feedback | "correct itself" | Make this closed-loop with an encoder.
Odometry | Estimating position from motion | "where is the robot?" | Calculate odometry from the wheel encoders.
SLAM | Mapping while locating itself | "robot vacuum map" | Explain the simplest SLAM setup for one room.
Sensor fusion | Combining sensors | "sensor is noisy" | Fuse accelerometer and gyro data.
