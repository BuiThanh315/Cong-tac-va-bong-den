let ElectricLamp = function (){
    this.status = false;
    this.getStatus =function (){
        return this.status;
    };

    this.turnOn = function (){
        this.status = true;
        console.log("Đèn đang bật");
    }
    this.turnOff = function (){
        this.status = false;
        console.log("Đèn đang tắt");
    }
}
let SwitchButton = function (status, lamp){
    this.status = status;
    this.lamp = null    ;

    this.connectToLamp = function (electricLamp){
        this.lamp = electricLamp;
    }
    this.switchOn = function (){
        this.status = true;
        if (this.lamp){
            this.lamp.turnOn();
        }
    }
    this.switchOff = function (){
        this.status = false;
        if (this.lamp){
            this.lamp.turnOff();
        }
    }
}
let Lamp = new ElectricLamp();
let Switch = new SwitchButton();
Switch.connectToLamp(Lamp);

for (let i = 1; i <= 10; i++) {
    console.log("Lần thứ " + i + ":");
    Switch.switchOn();
    Switch.switchOff();
    console.log("\n");
}