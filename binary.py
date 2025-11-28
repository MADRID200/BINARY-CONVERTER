### CONVERTING A NUMBER TO BINARY ###
converting = True
while converting:
    convert = input ("Would you like to converte a number into binary digits: [Y/N]").upper()
    if convert == "Y":
        num = int (input ("Input number to converte: "))
        running = True
        module = []
        x = num%2
        module.append (x)
        while running:
            num = num//2
            modulus = num%2
            module.append (modulus)
            if num <= 1:
                running = False
                module.reverse()
                print (module)
    else:
        converting = False
        print ("Thank you for using Spaincity Binary converter!")
input ("Press any key to exit.....")
