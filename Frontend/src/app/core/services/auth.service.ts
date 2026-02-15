import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private userSubject = new BehaviorSubject<any>(null)
    user$ = this.userSubject.asObservable();

    login(name: string, role: string){
        this.userSubject.next({
            name,
            role
        })
    }

    logout(){
        this.userSubject.next(null);
    }

    isLoggedIn(){
        return !!this.userSubject.value;  // What is !! ? Convert to boolean.
    }

    // getUser(){
    //     return this.user;
    // }

}