const background = "#101010"
const foreground = "#02a0a0c8"

console.log(game)
game.width = 500
game.height = 500 
const ctx = game.getContext("2d")
console.log(ctx)

function clear() { 
    ctx.fillStyle = background
    ctx.fillRect(0,0,game.width,game.height)  
}

function screen(p){
        return{
            x: (p.x + 1)/2*game.width,
            y: (1 -(p.y + 1)/2)*game.height,
        }
}

function point({x,y}) {
    s = 20;
    ctx.fillStyle = foreground
    ctx.fillRect(x - s/2,y - s/2,s,s)
} 

function project({x,y,z}){
    return{
        x: x/z,
        y: y/z,
        }
}

const fps = 60;
let dz = 1;

function rotate_xz({x,y,z},angle){
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    return{
        x: x*c-z*s,
        y,
        z: z*c+x*s,
    }
}

function translate_z({x,y,z},dz){
    return{x,y,z:z+dz}
}

const vs = [
    // {x:0.25,y:0.25,z:0.25},
    // {x:-0.25,y:0.25,z:0.25},
    // {x:-0.25,y:-0.25,z:0.25},
    // {x:0.25,y:-0.25,z:0.25},

    // {x:0.25,y:0.25,z:-0.25},
    // {x:-0.25,y:0.25,z:-0.25},
    // {x:-0.25,y:-0.25,z:-0.25},
    // {x:0.25,y:-0.25,z:-0.25},
    

    {x:-0.5, y:-0.5, z:0.25},
    {x:0.5, y:-0.5,z:0.25},
    {x:0, y:0.5, z:0.25},
    {x:-0.5,y:-0.5, z:-0.25},
    {x:0.5, y:-0.5, z:-0.25},
    {x:0, y:0.5, z:-0.25},
]

const fs = [
    // [0,1,2,3],
    // [4,5,6,7],
    // [0,4],
    // [1,5],
    // [2,6],
    // [3,7],

    [0, 1], [1, 2], [2, 0], // front face
    [3, 4], [4, 5], [5, 3], // back face
    [0, 3], [1, 4], [2, 5]  // connecting edges
]

function line(p1,p2){
    ctx.linewidth = 3
    ctx.strokeStyle = foreground
    ctx.beginPath();
    ctx.moveTo(p1.x,p1.y);
    ctx.lineTo(p2.x,p2.y);
    ctx.stroke();
}



let angle = 0;

function frame(){
    const dt = 1/fps;
    // dz += 1*dt;
    angle += (Math.PI)/2*dt;
    clear()

    // for(const v of vs){
    //     point(screen(project(translate_z(rotate_xz(v,angle),dz))))
    // }

    for(const f of fs){
        for(i = 0; i < f.length; i++){
            const a = vs[f[i]]
            const b = vs[f[(i+1)%f.length]]
            line(screen(project(translate_z(rotate_xz(a,angle),dz))),screen(project(translate_z(rotate_xz(b,angle),dz))))
        }
    }
    setTimeout(frame, 1000/fps);
}
setTimeout(frame, 1000/fps);