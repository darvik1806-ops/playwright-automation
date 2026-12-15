class Super1 {

constructor()
{

    console.log("Abhi");
}

}

class Super2 extends Super1{

constructor()
{

    super();
    console.log("Rutu");
}

}
let s2= new Super2();