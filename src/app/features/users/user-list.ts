// A page component that gets its data from a service.
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserService } from './user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
})
export class UserList {
  private userService = inject(UserService);

  // toSignal turns the Observable into a signal the template can read.
  // It also unsubscribes automatically when the component is destroyed.
  users = toSignal(this.userService.getUsers(), { initialValue: [] });
}

