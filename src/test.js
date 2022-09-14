class GuacdConnector{
		
    createInstance(){

        var guac_tunnel = new Guacamole.WebSocketTunnel("ws://127.0.0.1:8080/vm/stream");
        var guac = new Guacamole.Client(guac_tunnel);

        
        this.guacTunnel = guac_tunnel;
        this.guacClient = guac;
                    
        return guac;
    
    }
    
    connectGuacd(guac,VM_NAME){
        guac.onerror = function(error) {
            alert(error);
        };
        var display = document.getElementById("display");
        display.appendChild(guac.getDisplay().getElement());
        guac.connect("GUACD_IP=13.49.134.165"+"&VM_IP=192.168.2.5");
        window.onunload = function() {
            guac.disconnect();
        }
        
        var mouse = new Guacamole.Mouse(guac.getDisplay().getElement());

        mouse.onmousedown = 
        mouse.onmouseup   =
        mouse.onmousemove = function(mouseState) {
            guac.sendMouseState(mouseState);
        };
        
        // Keyboard
        var keyboard = new Guacamole.Keyboard(document);
        //keyboard.listenTo(document);

       /* keyboard.onkeydown = function (keysym) {
            guac.sendKeyEvent(1, keysym);
        };
        
        keyboard.onkeyup = function (keysym) {
            guac.sendKeyEvent(0, keysym);
        };*/

        this.guacKeyboard = keyboard;

    }
    
    displayMachine(guac){
        

    
        
                    
        this.guacTunnel.sendMessage('size', 800, 800)
        

        var display = document.getElementById("display");
        

        display.appendChild(guac.getDisplay().getElement());
        
        //let GUAC_WIDTH = Math.round($(window).width())
        //let GUAC_HEIGHT = Math.round($(window).height())
        
    }

}

function setKeyboard(guacKeyboard,guacInstance){
        
     guacKeyboard.onkeydown = function (keysym) {
        guacInstance.sendKeyEvent(1, keysym);
    };
    
    guacKeyboard.onkeyup = function (keysym) {
        guacInstance.sendKeyEvent(0, keysym);
    };
        
}

function setupBanditMachine(){
    
    BANDITguacdClass = new GuacdConnector();
    

    BANDITguacdInstance = BANDITguacdClass.createInstance();
    BANDITguacdClass.displayMachine(BANDITguacdInstance);
        
    BANDITguacdClass.connectGuacd(BANDITguacdInstance,"BANDIT");
    
    BANDITguacdInstance.sendSize("800","600");

    setKeyboard(BANDITguacdClass.guacKeyboard, BANDITguacdClass.guacClient);
    

}





var BANDITguacdClass;
var BANDITguacdInstance;

setupBanditMachine();