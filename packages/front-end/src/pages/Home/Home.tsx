import { Input } from '../../components/Input/Input'
import { Form } from '../../components/Form/Form'
import { Submit } from '../../components/Button/Submit/Submit';
import { Button } from '../../components/Button/Button';
import { useState } from 'react';
import { UserSchema } from 'shared';
import { UserRepository } from '../../repositories/UserRepository/UserRepository';
import { Card, CardBody, CardFooter, CardHeader } from '../../components/Card';
import "./Home.css"

const defaultForm = {
  firstName: '',
  lastName: '',
  mobile: '',
  email: '',
  address: '',
}

type Form = keyof typeof defaultForm;

export function Home() {
  const [foo, setFoo] = useState('')

  const submit = async (f: typeof defaultForm) => {
    console.log(f)
    const res = await UserRepository.create(f)
    setFoo(JSON.stringify(res))
  }

  return (
    <>
      <Form defaultFormObject={defaultForm} submitAction={submit} validationRules={UserSchema}>
        <Card>
          <CardHeader>
            <h1 className='home--page--create--user--card--title'>Create User</h1>
          </CardHeader>
          <CardBody>
            <div className='home--page--create--user--wrapper'>
              <Input <Form> name="firstName" label="Name" />
              <Input <Form> name="lastName" label="Last Name" />
              <Input <Form> name="mobile" label="Mobile" />
              <Input <Form> name="email" label="Email" />
              <Input <Form> name="address" label="Address" />
            </div>
          </CardBody>
          <CardFooter>
            <Submit>Create</Submit>
            <Button>Login</Button>
          </CardFooter>
        </Card>
      </Form>
      <pre>{foo}</pre>
    </>
  )

}
