export type BreathingPhase = 'inhale' | 'holdFull' | 'exhale' | 'holdEmpty';

export interface PhaseInfo {
  name: BreathingPhase;
  text: string;
  duration: number; // in seconds
  scale: number; // transform scale
  color: string; // theme color representation
}

export const PHASES: Record<BreathingPhase, PhaseInfo> = {
  inhale: {
    name: 'inhale',
    text: 'Inhale Deeply',
    duration: 4,
    scale: 1.5,
    color: 'var(--color-gold)'
  },
  holdFull: {
    name: 'holdFull',
    text: 'Hold Breath',
    duration: 4,
    scale: 1.5,
    color: '#a855f7' // purple
  },
  exhale: {
    name: 'exhale',
    text: 'Exhale Slowly',
    duration: 4,
    scale: 1.0,
    color: '#3b82f6' // blue
  },
  holdEmpty: {
    name: 'holdEmpty',
    text: 'Hold and Empty',
    duration: 4,
    scale: 1.0,
    color: '#6b7280' // gray
  }
};

export class BoxBreathingAnimator {
  private currentPhase: BreathingPhase = 'inhale';
  private secondsLeft: number = 4;
  private intervalId: number | null = null;
  private isRunning: boolean = false;

  private boxElement: HTMLElement;
  private timerElement: HTMLElement;
  private instructionElement: HTMLElement;
  private phaseIndicators: Record<BreathingPhase, HTMLElement>;

  constructor(
    boxElement: HTMLElement,
    timerElement: HTMLElement,
    instructionElement: HTMLElement,
    phaseIndicators: Record<BreathingPhase, HTMLElement>
  ) {
    this.boxElement = boxElement;
    this.timerElement = timerElement;
    this.instructionElement = instructionElement;
    this.phaseIndicators = phaseIndicators;
    this.reset();
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.tick(); // Run immediately
    this.intervalId = window.setInterval(() => this.tick(), 1000);
  }

  public pause(): void {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public reset(): void {
    this.pause();
    this.currentPhase = 'inhale';
    this.secondsLeft = PHASES.inhale.duration;
    this.updateUI();
    
    // Reset box scaling transition and classes
    this.boxElement.style.transition = 'none';
    this.boxElement.style.transform = 'scale(1.0)';
    this.boxElement.className = 'breathing-box';
  }

  private tick(): void {
    this.updateUI();

    if (this.secondsLeft === 0) {
      this.transitionToNextPhase();
    } else {
      this.secondsLeft--;
    }
  }

  private transitionToNextPhase(): void {
    // Determine next phase
    switch (this.currentPhase) {
      case 'inhale':
        this.currentPhase = 'holdFull';
        break;
      case 'holdFull':
        this.currentPhase = 'exhale';
        break;
      case 'exhale':
        this.currentPhase = 'holdEmpty';
        break;
      case 'holdEmpty':
        this.currentPhase = 'inhale';
        break;
    }

    const info = PHASES[this.currentPhase];
    this.secondsLeft = info.duration;

    // Apply smooth CSS transitions
    if (this.currentPhase === 'inhale') {
      this.boxElement.style.transition = `transform ${PHASES.inhale.duration}s linear, box-shadow 0.5s ease`;
      this.boxElement.style.transform = `scale(${PHASES.inhale.scale})`;
    } else if (this.currentPhase === 'exhale') {
      this.boxElement.style.transition = `transform ${PHASES.exhale.duration}s linear, box-shadow 0.5s ease`;
      this.boxElement.style.transform = `scale(${PHASES.exhale.scale})`;
    } else {
      // Hold states (no scale change, but we keep the scale)
      this.boxElement.style.transition = 'box-shadow 0.5s ease';
      this.boxElement.style.transform = `scale(${info.scale})`;
    }

    // Apply styling classes to the box
    this.boxElement.className = `breathing-box phase-${this.currentPhase}`;
    this.updateUI();
    this.secondsLeft--; // Count down the first tick of the new phase
  }

  private updateUI(): void {
    const info = PHASES[this.currentPhase];
    
    // Update labels
    this.timerElement.textContent = this.secondsLeft.toString();
    this.instructionElement.textContent = info.text;

    // Update active visual border/indicator
    Object.keys(this.phaseIndicators).forEach((key) => {
      const el = this.phaseIndicators[key as BreathingPhase];
      if (key === this.currentPhase) {
        el.classList.add('active');
        el.style.borderColor = info.color;
      } else {
        el.classList.remove('active');
        el.style.borderColor = '';
      }
    });

    // Update shadow/pulse glow color
    this.boxElement.style.boxShadow = `0 0 30px ${info.color}`;
  }

  public getStatus(): boolean {
    return this.isRunning;
  }
}
