import { Component } from "@angular/core";


@Component({
    selector:"app-counter",
    templateUrl:"./counter.html",
    styleUrls:["./counter.css"]
})
export class Counter {
    count:number = 0;

    increment(){
        this.count++;
    }
    reset(){
        this.count = 0;
    }
    decrement(){
        this.count--;
    }

}