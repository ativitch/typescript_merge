export function merge(collection_1:number[], collection_2:number[], collection_3:number[]):number[] {
    const result: number[]=[];
    let i1=0,i2=0,i3=collection_3.length-1;
    for (let i=0;i<collection_1.length+collection_2.length+collection_3.length;i++){
        const col1 = collection_1[i1] ?? Infinity,col2=collection_2[i2] ?? Infinity,col3=collection_3[i3] ?? Infinity;
        const minRes= Math.min(col1,col2,col3);
        if(minRes==col1){
            i1++;
            result.push(col1);
        }
        else if(minRes==col2){
            i2++;
            result.push(col2);
        }else{
            i3--;
            result.push(col3)
        }
    }
    return result;
}