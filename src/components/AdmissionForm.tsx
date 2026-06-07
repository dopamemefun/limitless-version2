import { DemoFormNotice, TextField, TextArea } from "./FormBits";

export function AdmissionForm({ kind }: { kind: "parent" | "district" }) {
  return (
    <div className="card-soft">
      <h2 className="text-2xl font-bold">
        {kind === "parent" ? "Parent registration form" : "District registration form"}
      </h2>
      <DemoFormNotice />
      <form
        className="mt-5 grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Thanks! This is a demo form — your information was not submitted.");
        }}
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label="First name" name="first" required autoComplete="given-name" />
          <TextField label="Last name" name="last" required autoComplete="family-name" />
        </div>
        <TextField label="Address" name="address" required autoComplete="street-address" />
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label="Phone" name="phone" type="tel" required autoComplete="tel" />
          <TextField label="Email" name="email" type="email" required autoComplete="email" />
        </div>
        <TextField label="Relationship to student" name="relationship" required placeholder="Parent, guardian, case manager…" />
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2"><TextField label="Child's name" name="childName" required /></div>
          <TextField label="Age" name="age" type="number" required />
        </div>
        <TextField label="Current school" name="currentSchool" />
        <TextArea label="Comments" name="comments" rows={4} placeholder="Anything you'd like us to know." />
        <button type="submit" className="btn-primary w-fit">Submit registration (demo)</button>
      </form>
    </div>
  );
}