import { AppShell } from './components/layout/AppShell'
import { Button } from './components/ui/Button'
import { Eyebrow } from './components/ui/Eyebrow'
import { SectionContainer } from './components/layout/SectionContainer'
import { DisplayHeading } from './components/ui/DisplayHeading'

function App() {
  return (
    <AppShell>
      <SectionContainer as="main" id="main" className="preview" aria-labelledby="preview-title">
        <div className="preview__copy">
          <Eyebrow>Foundation / 001</Eyebrow>
          <DisplayHeading as="h1" id="preview-title">A quieter kind<br />of signal.</DisplayHeading>
          <p className="type-body preview__description">
            Design system preview. The portfolio experience will take shape here in the next phase.
          </p>
          <div className="preview__actions">
            <Button>Explore the system</Button>
            <span className="preview__note">Phase one · foundations</span>
          </div>
        </div>
        <div className="preview__specimen" aria-label="Color and typography specimen">
          <span className="specimen__label">Material study <span>01—04</span></span>
          <div className="specimen__surface">
            <span className="specimen__mark" aria-hidden="true">K<span>.</span></span>
            <span className="specimen__caption">Light / graphite / form</span>
          </div>
          <div className="specimen__swatches" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
        </div>
      </SectionContainer>
    </AppShell>
  )
}

export default App
